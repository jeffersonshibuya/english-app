// Sync between devices, offline first.
// Every change to the save becomes a small record ("event") in an outbox kept on this device.
// When there is internet, the outbox goes to the server and records from other devices come back.
// Records are merged with fixed rules, so the order and the number of devices don't matter:
//   points: sum of what was earned, minus prizes traded (nothing is lost, nothing counts twice)
//   stars: the highest wins
//   days, medals, missions, stories: everything from every device is kept
//   review words, mistakes, puzzles, names, settings: the most recent change wins
// Until a server is set (settings.sync), records just wait in the outbox.

const KEY = 'englishQuest.sync'
const LISTS = { days: 60, medals: 0, missions: 120, stories: 0, homeDays: 60 } // 0 = no limit
const MAPS = ['srs', 'mistakes', 'puzzles']
const SETS = ['lastPlayed', 'extras', 'recent']
const COUNTERS = ['played', 'practiced']
const SETTINGS = ['rewards', 'family']

const uid = () =>
  globalThis.crypto?.randomUUID?.() ??
  'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 3) | 8).toString(16)
  })

function readMeta() {
  try {
    return { outbox: [], cursor: 0, lww: {}, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return { outbox: [], cursor: 0, lww: {} }
  }
}
let meta = readMeta()
if (!meta.deviceId) meta.deviceId = uid()
const writeMeta = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(meta))
  } catch {
    // storage full: records stay in memory until the next save works
  }
}

export const pendingCount = () => meta.outbox.length
export const deviceId = () => meta.deviceId

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const redeemKey = (r) => r.uid ?? `${r.id}@${r.date}`

// Records that turn profile a into profile b. a may be null (a new profile).
export function profileEvents(a, b) {
  const out = []
  const ev = (kind, data) => out.push({ kind, profile: b.id, data })
  const A = a ?? { id: b.id, stars: {}, redeemed: [], pointsTotal: 0 }
  if (!a || A.name !== b.name || A.avatar !== b.avatar) ev('profile', { name: b.name, avatar: b.avatar })
  const earned = (b.pointsTotal ?? 0) - (A.pointsTotal ?? 0)
  if (earned > 0) ev('earn', { n: earned })
  const had = new Set((A.redeemed ?? []).map(redeemKey))
  ;(b.redeemed ?? []).filter((r) => !had.has(redeemKey(r))).forEach((r) => ev('spend', r))
  Object.entries(b.stars ?? {}).forEach(([level, n]) => n > (A.stars?.[level] ?? 0) && ev('stars', { level, n }))
  Object.keys(LISTS).forEach((field) => {
    const old = new Set(A[field] ?? [])
    const values = (b[field] ?? []).filter((v) => !old.has(v))
    if (values.length) ev('add', { field, values })
  })
  MAPS.forEach((field) => {
    const x = A[field] ?? {}
    const y = b[field] ?? {}
    new Set([...Object.keys(x), ...Object.keys(y)]).forEach((key) => {
      if (!same(x[key], y[key])) ev('map', { field, key, value: y[key] ?? null })
    })
  })
  ;[...SETS, ...COUNTERS].forEach((field) => !same(A[field], b[field]) && b[field] !== undefined && ev('set', { field, value: b[field] }))
  return out
}

// Records that turn the whole save a into b (profiles added, changed or removed; shared settings).
export function stateEvents(a, b) {
  const out = []
  const before = new Map((a?.profiles ?? []).map((p) => [p.id, p]))
  b.profiles.forEach((p) => {
    const old = before.get(p.id)
    if (old !== p) out.push(...profileEvents(old ?? null, p))
    before.delete(p.id)
  })
  before.forEach((_, id) => out.push({ kind: 'removed', profile: id, data: {} }))
  SETTINGS.forEach((key) => {
    if (!same(a?.settings?.[key], b.settings?.[key])) out.push({ kind: 'settings', profile: null, data: { key, value: b.settings?.[key] ?? null } })
  })
  return out
}

// The last save this module has seen. Changes after it become records.
let seen = null
export function track(state) {
  if (seen === null || seen === state) {
    seen = state
    return 0
  }
  const at = new Date().toISOString()
  const events = stateEvents(seen, state).map((e) => ({ ...e, id: uid(), at }))
  seen = state
  if (!events.length) return 0
  events.forEach((e) => {
    const k = lwwKey(e)
    if (k) meta.lww[k] = at
  })
  meta.outbox.push(...events)
  writeMeta()
  return events.length
}

// The first time sync is turned on, everything already saved goes up as records.
export function bootstrap(state) {
  if (meta.bootstrapped) return
  const at = new Date().toISOString()
  const events = stateEvents({ profiles: [], settings: {} }, state).map((e) => ({ ...e, id: uid(), at }))
  meta.outbox.push(...events)
  meta.bootstrapped = true
  seen = state
  writeMeta()
}

function lwwKey(e) {
  if (e.kind === 'profile') return `${e.profile}:profile`
  if (e.kind === 'map') return `${e.profile}:${e.data.field}:${e.data.key}`
  if (e.kind === 'set' && !COUNTERS.includes(e.data.field)) return `${e.profile}:${e.data.field}`
  if (e.kind === 'settings') return `settings:${e.data.key}`
  return null
}

const blank = (id) => ({ id, name: '?', avatar: '🙂', stars: {}, mistakes: {}, played: 0, lastPlayed: null, days: [], medals: [], puzzles: {}, missions: [], redeemed: [], extras: null, srs: {}, recent: [], stories: [], homeDays: [], points: 0, pointsTotal: 0 })

// Apply records from other devices to a save. lww holds the time of the latest change per value.
export function applyEvents(state, events, lww = {}) {
  let profiles = [...state.profiles]
  const settings = { ...state.settings }
  const newer = (e) => {
    const k = lwwKey(e)
    if (!k) return true
    if (lww[k] && lww[k] > e.at) return false
    lww[k] = e.at
    return true
  }
  const edit = (id, fn) => {
    const i = profiles.findIndex((p) => p.id === id)
    const p = i >= 0 ? profiles[i] : blank(id)
    const np = fn({ ...p })
    profiles = i >= 0 ? profiles.map((x, j) => (j === i ? np : x)) : [...profiles, np]
  }
  for (const e of events) {
    const d = e.data
    if (e.kind === 'settings') {
      if (newer(e)) settings[d.key] = d.value ?? undefined
      continue
    }
    if (e.kind === 'removed') {
      profiles = profiles.filter((p) => p.id !== e.profile)
      continue
    }
    if (!newer(e)) continue
    edit(e.profile, (p) => {
      switch (e.kind) {
        case 'profile':
          return { ...p, name: d.name, avatar: d.avatar }
        case 'earn':
          return { ...p, points: (p.points ?? 0) + d.n, pointsTotal: (p.pointsTotal ?? 0) + d.n }
        case 'spend':
          if ((p.redeemed ?? []).some((r) => redeemKey(r) === redeemKey(d))) return p
          return { ...p, points: (p.points ?? 0) - d.cost, redeemed: [...(p.redeemed ?? []), d].sort((x, y) => (x.date < y.date ? -1 : 1)) }
        case 'stars':
          return { ...p, stars: { ...p.stars, [d.level]: Math.max(p.stars?.[d.level] ?? 0, d.n) } }
        case 'add': {
          const all = [...new Set([...(p[d.field] ?? []), ...d.values])]
          if (d.field !== 'medals' && d.field !== 'stories') all.sort()
          return { ...p, [d.field]: LISTS[d.field] ? all.slice(-LISTS[d.field]) : all }
        }
        case 'map': {
          const m = { ...(p[d.field] ?? {}) }
          if (d.value == null) delete m[d.key]
          else m[d.key] = d.value
          return { ...p, [d.field]: m }
        }
        case 'set':
          if (COUNTERS.includes(d.field)) return { ...p, [d.field]: Math.max(p[d.field] ?? 0, d.value ?? 0) }
          return { ...p, [d.field]: d.value }
        default:
          return p
      }
    })
  }
  return { ...state, profiles, settings }
}

// Send the outbox and fetch what other devices sent. config: { api, token } from the login.
// Returns the merged save, or null when nothing came back. Safe to call any time: offline it just fails quietly.
export async function syncNow(state, config) {
  if (!config?.api || !config?.token || !navigator.onLine) return null
  const headers = { 'content-type': 'application/json', authorization: `Bearer ${config.token}` }
  const sending = meta.outbox.slice(0, 500)
  if (sending.length) {
    const res = await fetch(`${config.api}/events`, { method: 'POST', headers, body: JSON.stringify({ device: meta.deviceId, events: sending }) })
    if (!res.ok) throw new Error(`sync send ${res.status}`)
    const sent = new Set(sending.map((e) => e.id))
    meta.outbox = meta.outbox.filter((e) => !sent.has(e.id))
    writeMeta()
  }
  const res = await fetch(`${config.api}/events?after=${meta.cursor}&device=${encodeURIComponent(meta.deviceId)}`, { headers })
  if (!res.ok) throw new Error(`sync fetch ${res.status}`)
  const { events = [], cursor } = await res.json()
  if (cursor != null) meta.cursor = cursor
  writeMeta()
  if (!events.length) return null
  const merged = applyEvents(state, events, meta.lww)
  seen = merged // changes that came from other devices are not sent back
  writeMeta()
  return merged
}

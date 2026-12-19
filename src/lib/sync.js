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

// Merge records that came from other devices; they are not sent back.
export function applyRemote(state, events) {
  const merged = applyEvents(state, events, meta.lww)
  seen = merged
  writeMeta()
  return merged
}

// --- Data API (Neon). api: base URL, getToken: async () => JWT of the signed-in parent ---
async function call(api, jwt, path, { method = 'GET', body, prefer } = {}) {
  const headers = { authorization: `Bearer ${jwt}`, accept: 'application/json' }
  if (body) headers['content-type'] = 'application/json'
  if (prefer) headers.prefer = prefer
  const res = await fetch(`${api}/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
  if (!res.ok) throw new Error(`sync ${method} ${path.split('?')[0]}: ${res.status}`)
  return res.status === 204 || res.headers.get('content-length') === '0' ? null : res.json().catch(() => null)
}

// The family of the signed-in parent; created on the first sync.
async function familyId(api, jwt) {
  if (meta.family) return meta.family
  let rows = await call(api, jwt, 'families?select=id')
  if (!rows?.length) {
    // another device may create it at the same moment: then just read it again
    rows = await call(api, jwt, 'families?select=id', { method: 'POST', body: {}, prefer: 'return=representation' }).catch(() => call(api, jwt, 'families?select=id'))
  }
  meta.family = rows[0].id
  writeMeta()
  return meta.family
}

let running = null
// Send the outbox and fetch what other devices sent. Returns the records to merge (may be empty).
// Offline, or with nobody signed in, it does nothing. Two calls at once share one run.
export function syncNow(api, getToken) {
  running ??= (async () => {
    try {
      if (!navigator.onLine) return []
      const jwt = await getToken()
      if (!jwt) return []
      const fam = await familyId(api, jwt)
      await call(api, jwt, 'devices?on_conflict=id', { method: 'POST', body: { id: meta.deviceId, family_id: fam, label: navigator.platform || null }, prefer: 'resolution=ignore-duplicates,return=minimal' })
      while (meta.outbox.length) {
        const batch = meta.outbox.slice(0, 200)
        const rows = batch.map((e) => ({ id: e.id, family_id: fam, device_id: meta.deviceId, profile_id: e.profile ?? null, kind: e.kind, data: e.data, client_at: e.at }))
        await call(api, jwt, 'events?on_conflict=id', { method: 'POST', body: rows, prefer: 'resolution=ignore-duplicates,return=minimal' })
        const sent = new Set(batch.map((e) => e.id))
        meta.outbox = meta.outbox.filter((e) => !sent.has(e.id))
        writeMeta()
      }
      const got = []
      for (;;) {
        const page = await call(api, jwt, `events?select=seq,id,profile_id,kind,data,client_at&family_id=eq.${fam}&device_id=neq.${encodeURIComponent(meta.deviceId)}&seq=gt.${meta.cursor}&order=seq.asc&limit=500`)
        if (!page?.length) break
        got.push(...page.map((r) => ({ id: r.id, kind: r.kind, profile: r.profile_id, data: r.data, at: r.client_at })))
        meta.cursor = page[page.length - 1].seq
        writeMeta()
        if (page.length < 500) break
      }
      meta.lastSync = new Date().toISOString()
      writeMeta()
      return got
    } finally {
      running = null
    }
  })()
  return running
}

export const lastSync = () => meta.lastSync ?? null

// Signing out forgets the family on this device (progress stays on the device).
export function forgetFamily() {
  delete meta.family
  meta.cursor = 0
  meta.bootstrapped = false
  meta.outbox = []
  meta.lww = {}
  seen = null
  writeMeta()
}

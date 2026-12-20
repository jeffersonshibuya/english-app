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
const LISTS = { days: 60, medals: 0, missions: 120, stories: 0, homeDays: 60, levelsPassed: 0 } // levelsPassed: levels whose test the child passed // 0 = no limit
const MAPS = ['srs', 'mistakes', 'puzzles', 'activity', 'records', 'exams', 'wishes', 'asks'] // asks: trades and home missions waiting for the parents (src/lib/asks.js) // exams: best result of each level test; wishes: prize requests (src/lib/wishes.js) // activity: per day and device (src/lib/activity.js); records: best arcade scores
const SETS = ['lastPlayed', 'extras', 'recent', 'cred', 'level'] // level: the level the child is playing now // cred: player's password hash (src/lib/password.js)
const COUNTERS = ['played', 'practiced']
const SETTINGS = ['rewards', 'family', 'parentPin', 'familyInfo'] // parentPin: hash of the parents' PIN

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

// A player's photo stays ONLY on the device (src/photo): an old picture avatar (data URL)
// is never sent, and an old copy still in the cloud is never brought back; both become 'av1:photo=1'.
const cloudAvatar = (v) => (typeof v === 'string' && v.startsWith('data:') ? 'av1:photo=1' : v)

// Records that turn profile a into profile b. a may be null (a new profile).
export function profileEvents(a, b) {
  const out = []
  const ev = (kind, data) => out.push({ kind, profile: b.id, data })
  const A = a ?? { id: b.id, stars: {}, redeemed: [], pointsTotal: 0 }
  if (!a || A.name !== b.name || A.avatar !== b.avatar) ev('profile', { name: b.name, avatar: cloudAvatar(b.avatar) })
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

const blank = (id) => ({ id, name: '?', avatar: '🙂', stars: {}, mistakes: {}, played: 0, lastPlayed: null, days: [], medals: [], puzzles: {}, missions: [], redeemed: [], extras: null, srs: {}, recent: [], stories: [], homeDays: [], level: 'L1', levelsPassed: [], exams: {}, points: 0, pointsTotal: 0 })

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
          return { ...p, name: d.name, avatar: cloudAvatar(d.avatar) }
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

// The family of the signed-in parent (a family can have several parents); created on the first sync.
// The database adds the creator as the family's first parent. The new row is only readable after
// that, so it is created with return=minimal and then read.
async function familyId(api, jwt) {
  if (meta.family) return meta.family
  let rows = await call(api, jwt, 'families?select=id')
  if (!rows?.length) {
    // invited by e-mail? the database adds this parent to that family (fails quietly when not invited)
    await call(api, jwt, 'family_members', { method: 'POST', body: { invite_code: null }, prefer: 'return=minimal' }).catch(() => null)
    rows = await call(api, jwt, 'families?select=id')
  }
  if (!rows?.length) {
    // another device may create it at the same moment: then the database refuses this one, just read again
    await call(api, jwt, 'families', { method: 'POST', body: {}, prefer: 'return=minimal' }).catch(() => null)
    rows = await call(api, jwt, 'families?select=id')
  }
  if (!rows?.length) throw new Error('sync: no family')
  meta.family = rows[0].id
  writeMeta()
  return meta.family
}

// The user id inside the login token (only to mark "you" in the list of parents).
function tokenSubject(jwt) {
  try {
    const part = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(part + '='.repeat((4 - (part.length % 4)) % 4))).sub ?? null
  } catch {
    return null
  }
}

async function signedIn(api, getToken) {
  if (!navigator.onLine) throw new Error('offline')
  const jwt = await getToken()
  if (!jwt) throw new Error('signed out')
  await familyId(api, jwt)
  return jwt
}

// Parents in this family: [{ email, isMe, joinedAt }]
export async function listMembers(api, getToken) {
  const jwt = await signedIn(api, getToken)
  const me = tokenSubject(jwt)
  const rows = await call(api, jwt, 'family_members?select=auth_subject,email,joined_at&order=joined_at.asc')
  return (rows ?? []).map((r) => ({ email: r.email ?? null, isMe: r.auth_subject === me, joinedAt: r.joined_at }))
}

// Invites this family made, newest first: who, until when, and whether someone already used it.
export async function listInvites(api, getToken) {
  const jwt = await signedIn(api, getToken)
  const me = tokenSubject(jwt)
  const rows = await call(api, jwt, 'invites?select=code,email,expires_at,used_at,used_by,created_by&order=expires_at.desc&limit=20')
  return (rows ?? []).map((r) => ({ code: r.code, email: r.email ?? null, expiresAt: r.expires_at, usedAt: r.used_at ?? null, byMe: r.created_by === me }))
}

// Cancel an invite that was not used yet (e.g. a wrong e-mail). Used invites stay as history.
export async function cancelInvite(api, getToken, code) {
  const jwt = await signedIn(api, getToken)
  await call(api, jwt, `invites?code=eq.${encodeURIComponent(code)}`, { method: 'DELETE', prefer: 'return=minimal' })
}

// A one-time code (valid 48 hours) for another parent to join this family: { code, expiresAt }
// With an e-mail, that Google account joins by itself the first time it signs in (valid 7 days).
export async function createInvite(api, getToken, email) {
  const jwt = await signedIn(api, getToken)
  const body = email ? { email: String(email).trim().toLowerCase() } : {}
  const rows = await call(api, jwt, 'invites?select=code,expires_at,email', { method: 'POST', body, prefer: 'return=representation' })
  return { code: rows[0].code, expiresAt: rows[0].expires_at, email: rows[0].email ?? null }
}

// Join another parent's family with their code. Throws Error('invalid') for a wrong, used or
// expired code. On success this device forgets its old family; the caller then sends the
// device's progress again (bootstrap) and syncs, so everything ends up in the new family.
export async function joinFamily(api, getToken, code) {
  if (!navigator.onLine) throw new Error('offline')
  const jwt = await getToken()
  if (!jwt) throw new Error('signed out')
  const clean = String(code ?? '').toUpperCase().replace(/[^0-9A-F]/g, '')
  if (clean.length !== 8) throw new Error('invalid')
  try {
    await call(api, jwt, 'family_members', { method: 'POST', body: { invite_code: clean }, prefer: 'return=minimal' })
  } catch (e) {
    if (/: 4\d\d$/.test(e.message)) throw new Error('invalid')
    throw e
  }
  forgetFamily()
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

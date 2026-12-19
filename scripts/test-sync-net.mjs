// Checks sending and receiving records through a fake Data API.
const store = {}
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) }
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true, platform: 'test' }, configurable: true })
const db = { families: [], events: [], devices: [] }; let seq = 0; const calls = []
globalThis.fetch = async (url, o = {}) => {
  const u = new URL(url); const t = u.pathname.split('/').pop(); calls.push(`${o.method ?? 'GET'} ${t}`)
  const ok = (b, st = 200) => ({ ok: true, status: st, headers: { get: () => null }, json: async () => b })
  if (o.headers.authorization !== 'Bearer JWT') return { ok: false, status: 401 }
  if (t === 'families') { if (o.method === 'POST') { db.families.push({ id: 'F1' }); return ok([{ id: 'F1' }], 201) } return ok(db.families) }
  if (t === 'devices') return ok(null, 201)
  if (t === 'events' && o.method === 'POST') { for (const r of JSON.parse(o.body)) if (!db.events.some((e) => e.id === r.id)) db.events.push({ ...r, seq: ++seq }); return ok(null, 201) }
  if (t === 'events') { const after = +u.searchParams.get('seq').slice(3); const not = u.searchParams.get('device_id').slice(4); return ok(db.events.filter((e) => e.seq > after && e.device_id !== not)) }
}
const S = await import('../src/lib/sync.js')
const assert = (await import('node:assert/strict')).default
const st = { profiles: [{ id: 'p1', name: 'Ana', avatar: '🦊', stars: { a: 2 }, pointsTotal: 10, points: 10 }], settings: {} }
S.bootstrap(st)
const got = await S.syncNow('https://x/rest/v1', async () => 'JWT')
assert.equal(got.length, 0); assert.equal(S.pendingCount(), 0); assert.ok(db.events.length >= 3)
// another device's record arrives
db.events.push({ id: 'z', family_id: 'F1', device_id: 'other', profile_id: 'p1', kind: 'earn', data: { n: 7 }, client_at: new Date().toISOString(), seq: ++seq })
const got2 = await S.syncNow('https://x/rest/v1', async () => 'JWT')
assert.equal(got2.length, 1)
const merged = S.applyRemote(st, got2)
assert.equal(merged.profiles[0].points, 17)
assert.equal(S.track(merged), 0) // merged records are not sent back
assert.equal((await S.syncNow('https://x/rest/v1', async () => null)).length, 0) // signed out: nothing
console.log(calls.join(' | ')); console.log('NET OK')

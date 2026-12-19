// Checks sending and receiving records through a fake Data API.
const store = {}
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) }
Object.defineProperty(globalThis, 'navigator', { value: { onLine: true, platform: 'test' }, configurable: true })
const db = { families: [], events: [], devices: [], members: [], invites: [], myFamily: () => db.members.find((m) => m.auth_subject === 'u1')?.family_id }; let seq = 0; const calls = []
globalThis.fetch = async (url, o = {}) => {
  const u = new URL(url); const t = u.pathname.split('/').pop(); calls.push(`${o.method ?? 'GET'} ${t}`)
  const ok = (b, st = 200) => ({ ok: true, status: st, headers: { get: () => null }, json: async () => b })
  if (o.headers.authorization !== `Bearer ${JWT}`) return { ok: false, status: 401 }
  if (t === 'families') { if (o.method === 'POST') { db.families.push({ id: 'F1' }); db.members.push({ auth_subject: 'u1', family_id: 'F1', email: 'pai@x.com', joined_at: '2026-12-19T10:00:00Z' }); return ok(null, 201) } return ok(db.families.filter((f) => f.id === db.myFamily())) }
  if (t === 'invites') { const code = 'ABCD1234'; db.invites.push({ code, family_id: db.myFamily() }); return ok([{ code, expires_at: '2026-12-21T10:00:00Z' }], 201) }
  if (t === 'family_members' && o.method === 'POST') { const { invite_code } = JSON.parse(o.body); const inv = db.invites.find((i) => i.code === invite_code && !i.used); if (!inv) return { ok: false, status: 400, headers: { get: () => null } }; inv.used = true; db.members = db.members.filter((m) => m.auth_subject !== 'u1'); db.members.push({ auth_subject: 'u1', family_id: inv.family_id, email: 'pai@x.com', joined_at: '2026-12-19T11:00:00Z' }); return ok(null, 201) }
  if (t === 'family_members') return ok(db.members.filter((m) => m.family_id === db.myFamily()))
  if (t === 'devices') return ok(null, 201)
  if (t === 'events' && o.method === 'POST') { for (const r of JSON.parse(o.body)) { if (r.family_id !== db.myFamily()) return { ok: false, status: 403 }; if (!db.events.some((e) => e.id === r.id)) db.events.push({ ...r, seq: ++seq }) } return ok(null, 201) }
  if (t === 'events') { const after = +u.searchParams.get('seq').slice(3); const not = u.searchParams.get('device_id').slice(4); return ok(db.events.filter((e) => e.family_id === db.myFamily() && e.seq > after && e.device_id !== not)) }
}
const S = await import('../src/lib/sync.js')
const assert = (await import('node:assert/strict')).default
// login token with sub u1 (only the payload matters here)
const JWT = 'h.' + btoa(JSON.stringify({ sub: 'u1' })).replace(/=+$/, '') + '.s'
const st = { profiles: [{ id: 'p1', name: 'Ana', avatar: '🦊', stars: { a: 2 }, pointsTotal: 10, points: 10 }], settings: {} }
S.bootstrap(st)
const got = await S.syncNow('https://x/rest/v1', async () => JWT)
assert.equal(got.length, 0); assert.equal(S.pendingCount(), 0); assert.ok(db.events.length >= 3)
// another device's record arrives
db.events.push({ id: 'z', family_id: 'F1', device_id: 'other', profile_id: 'p1', kind: 'earn', data: { n: 7 }, client_at: new Date().toISOString(), seq: ++seq })
const got2 = await S.syncNow('https://x/rest/v1', async () => JWT)
assert.equal(got2.length, 1)
const merged = S.applyRemote(st, got2)
assert.equal(merged.profiles[0].points, 17)
assert.equal(S.track(merged), 0) // merged records are not sent back
assert.equal((await S.syncNow('https://x/rest/v1', async () => null)).length, 0) // signed out: nothing
// two parents: invite, list, join another family
const tok = async () => JWT
const inv = await S.createInvite('https://x/rest/v1', tok)
assert.equal(inv.code, 'ABCD1234')
const ms = await S.listMembers('https://x/rest/v1', tok)
assert.deepEqual(ms.map((m) => [m.email, m.isMe]), [['pai@x.com', true]])
await assert.rejects(S.joinFamily('https://x/rest/v1', tok, 'nope'), /invalid/)
await assert.rejects(S.joinFamily('https://x/rest/v1', tok, 'FFFF0000'), /invalid/)
// the other family F2 has its own invite and a record from the mother's phone
db.families.push({ id: 'F2' }); db.invites.push({ code: 'BEEF0001', family_id: 'F2' })
db.events.push({ id: 'm1', family_id: 'F2', device_id: 'mae', profile_id: 'p9', kind: 'profile', data: { name: 'Bia', avatar: '🐼' }, client_at: new Date().toISOString(), seq: ++seq })
await S.joinFamily('https://x/rest/v1', tok, 'beef-0001')
S.bootstrap(merged) // what useCloudSync does after joining
assert.ok(S.pendingCount() > 0)
const got3 = await S.syncNow('https://x/rest/v1', tok)
assert.equal(S.pendingCount(), 0)
assert.ok(db.events.some((e) => e.family_id === 'F2' && e.profile_id === 'p1')) // this device's progress went to F2
assert.ok(got3.some((e) => e.profile === 'p9')) // and the family's came down
console.log(calls.join(' | ')); console.log('NET OK')

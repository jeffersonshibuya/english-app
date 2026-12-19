// Checks the sync merge rules: two devices play offline, then exchange records.
// Run: npm run test:sync
const store = {}
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) }
const S = await import('../src/lib/sync.js')
const assert = (await import('node:assert/strict')).default
const p0 = { id: 'p1', name: 'Ana', avatar: '🦊', stars: { a: 1 }, days: ['2026-12-18'], redeemed: [], points: 10, pointsTotal: 10, srs: {}, mistakes: {}, puzzles: {}, medals: [], missions: [], stories: [], homeDays: [], played: 1 }
const base = { profiles: [p0], settings: {} }
// device A and device B both start from base and play offline
const a = { ...base, profiles: [{ ...p0, stars: { a: 3 }, points: 20, pointsTotal: 20, days: ['2026-12-18', '2026-12-19'], played: 2, srs: { cat: { box: 0, due: '2026-12-20' } } }] }
const b = { ...base, profiles: [{ ...p0, stars: { a: 2, b: 1 }, points: 15 - 0 + 0, pointsTotal: 25, redeemed: [{ uid: 'r1', id: 'ice', cost: 10, date: '2026-12-19T10:00:00Z' }], played: 3 }] }
b.profiles[0].points = 25 - 10
const at = (t) => (e) => ({ ...e, id: Math.random() + '', at: t })
const ea = S.stateEvents(base, a).map(at('2026-12-19T10:01:00Z'))
const eb = S.stateEvents(base, b).map(at('2026-12-19T10:02:00Z'))
const onA = S.applyEvents(a, eb, {})
const onB = S.applyEvents(b, ea, {})
const pa = onA.profiles[0], pb = onB.profiles[0]

assert.deepEqual(pa.stars, { a: 3, b: 1 })
assert.equal(pa.pointsTotal, 35); assert.equal(pa.points, 25)
assert.equal(pb.pointsTotal, 35); assert.equal(pb.points, 25)
assert.deepEqual(pa.stars, pb.stars); assert.deepEqual(pa.days, pb.days); assert.deepEqual(pa.srs, pb.srs)
assert.equal(pa.played, 3); assert.equal(pb.played, 3)
// replaying the same spend does not charge twice
assert.equal(S.applyEvents(onA, eb.filter((e) => e.kind === 'spend'), {}).profiles[0].points, 25)
// fresh device builds everything from all records
const fresh = S.applyEvents({ profiles: [], settings: {} }, [...S.stateEvents({ profiles: [], settings: {} }, base).map(at('2026-12-18T00:00:00Z')), ...ea, ...eb], {})
assert.equal(fresh.profiles[0].points, 25); assert.equal(fresh.profiles[0].name, 'Ana')
// track(): first call only remembers, later changes become outbox records
S.track(base); assert.equal(S.track(a) > 0, true); console.log('pending', S.pendingCount())
console.log('ALL OK')

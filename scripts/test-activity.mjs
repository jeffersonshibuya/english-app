// Checks the weekly-report activity: recorded per day and device, merged from two devices.
// Run: npm run test:sync
const store = {}
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = v) }
const S = await import('../src/lib/sync.js')
const A = await import('../src/lib/activity.js')
const { today } = await import('../src/lib/storage.js')
const assert = (await import('node:assert/strict')).default

assert.equal(A.skillOf('listen'), 'listening'); assert.equal(A.skillOf('spellingbee'), 'writing')
assert.equal(A.skillOf('dialogue'), 'listening'); assert.equal(A.skillOf('buildsentence'), 'grammar')
assert.equal(A.skillOf('room3d'), 'vocabulary'); assert.equal(A.skillOf('xyz'), 'other')

const d = today()
const p0 = { id: 'p1', name: 'Ana', avatar: '🦊', stars: {}, srs: { dog: { box: 1 } }, activity: {} }
// device A (this process): answers and time
let a = A.recordAnswer(p0, 'listen', 'cat', true)
a = A.recordAnswer(a, 'listen', 'cat', true) // same word: new only once
a = A.recordAnswer(a, 'type', 'dog', true) // already in review: not new
a = A.recordAnswer(a, 'type', 'bird', false)
a = A.recordTime(A.recordDone(a), 5 * 60000)
const keyA = `${d}:${S.deviceId()}`
assert.deepEqual(a.activity[keyA].words, ['cat']); assert.equal(a.activity[keyA].done, 1)
// device B: same day, its own key
const keyB = `${d}:other-device`
const b = { ...p0, activity: { [keyB]: { ms: 3 * 60000, ok: { writing: 2 }, no: { listening: 1 }, words: ['fish'], done: 2 } } }
// an old day is dropped when writing
const old = A.recordAnswer({ ...p0, activity: { '2020-01-01:x': { ms: 1 } } }, 'listen', 'cow', true)
assert.equal(old.activity['2020-01-01:x'], undefined)

const base = { profiles: [p0], settings: {} }
const at = (t) => (e) => ({ ...e, id: Math.random() + '', at: t })
const ea = S.stateEvents(base, { ...base, profiles: [a] }).map(at('2026-12-19T10:01:00Z'))
const eb = S.stateEvents(base, { ...base, profiles: [b] }).map(at('2026-12-19T10:02:00Z'))
const onA = S.applyEvents({ ...base, profiles: [a] }, eb, {}).profiles[0]
const onB = S.applyEvents({ ...base, profiles: [b] }, ea, {}).profiles[0]
assert.deepEqual(onA.activity, onB.activity) // both devices end with both records
const r = A.weekReport(onA)
assert.equal(r.minutes, 8); assert.equal(r.done, 3)
assert.deepEqual(r.words.sort(), ['cat', 'fish'])
const listening = r.skills.find((x) => x.skill === 'listening')
assert.equal(listening.ok, 2); assert.equal(listening.total, 3)
assert.equal(r.days.at(-1).played, true)
console.log('ACTIVITY OK')

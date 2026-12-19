// Progress is saved only on this device (localStorage). No login, no server.
const KEY = 'englishQuest.v1'

const empty = () => ({ profiles: [], activeId: null, settings: { sound: true, rewards: null } })

// Older saves are upgraded in place, so nobody loses progress.
const base = (p) => ({ stars: {}, mistakes: {}, played: 0, lastPlayed: null, days: [], medals: [], puzzles: {}, missions: [], redeemed: [], extras: null, srs: {}, recent: [], stories: [], homeDays: [], ...p })
// Saves from before points existed get the points their stars and missions would have earned.
const upgrade = (p) => {
  const q = base(p)
  if (q.points == null) {
    const n = Object.values(q.stars).reduce((a, s) => a + s * 5, 0) + q.missions.length * 20
    return { ...q, points: n, pointsTotal: n }
  }
  return q
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty()
    const s = { ...empty(), ...JSON.parse(raw) }
    return { ...s, settings: { ...empty().settings, ...s.settings }, profiles: s.profiles.map(upgrade) }
  } catch {
    return empty()
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage full or blocked: the game still works, progress just isn't kept
  }
}

export const newProfile = (name, avatar) => upgrade({ id: `p${Date.now()}`, name, avatar })

export function starsFor(errors) {
  if (errors <= 1) return 3
  if (errors <= 3) return 2
  return 1
}

// Local calendar date, e.g. 2026-12-18
export const today = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

// Consecutive days played, ending today (or yesterday, so the streak isn't lost before playing today)
export function streak(days) {
  const set = new Set(days)
  const d = new Date()
  if (!set.has(today(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (set.has(today(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

// Backup: the whole save as a text code to copy and paste on another device.
export const exportCode = (state) => 'EQ1:' + btoa(unescape(encodeURIComponent(JSON.stringify(state))))

export function importCode(code) {
  const raw = code.trim().replace(/^EQ1:/, '')
  const s = JSON.parse(decodeURIComponent(escape(atob(raw))))
  if (!s || !Array.isArray(s.profiles)) throw new Error('invalid')
  return { ...empty(), ...s, settings: { ...empty().settings, ...s.settings }, profiles: s.profiles.map(upgrade) }
}

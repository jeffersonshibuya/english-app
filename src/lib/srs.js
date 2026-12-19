// Spaced review: every word or sentence learned comes back after 1, 3, 7, 15 and 30 days.
// A mistake sends it back to the start. The daily mission is built from what is due.
import { today } from './storage'

export const INTERVALS = [1, 3, 7, 15, 30]

export function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number)
  return today(new Date(y, m - 1, d + n))
}

// hits and missed are keys from a finished round; only keys the game knows are kept.
export function review(srs = {}, hits, missed, known) {
  const day = today()
  const out = { ...srs }
  const bad = new Set(missed)
  new Set(hits).forEach((k) => {
    if (!known(k) || bad.has(k)) return
    const cur = out[k]
    // a word answered right again before it is due does not move up
    if (cur && cur.due > day) return
    const box = cur ? Math.min(cur.box + 1, INTERVALS.length - 1) : 0
    out[k] = { box, due: addDays(day, INTERVALS[box]) }
  })
  bad.forEach((k) => known(k) && (out[k] = { box: 0, due: addDays(day, INTERVALS[0]) }))
  return out
}

export const dueKeys = (srs = {}, day = today()) =>
  Object.entries(srs)
    .filter(([, v]) => v.due <= day)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].box - b[1].box))
    .map(([k]) => k)

// How well the child is doing lately, to make levels easier or harder.
export function difficulty(recent = []) {
  if (recent.length < 15) return 'normal'
  const rate = recent.filter(Boolean).length / recent.length
  if (rate < 0.6) return 'easy'
  if (rate > 0.9 && recent.length >= 20) return 'hard'
  return 'normal'
}

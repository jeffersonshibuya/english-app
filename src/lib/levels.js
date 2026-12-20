// Where a child is in the levels, from the profile alone (nothing extra is saved for this):
//   profile.level         the level being played now ('L1', 'L2'...)
//   profile.levelsPassed  levels whose test ("Prova do nível") the child passed
//   profile.exams         best result of each test: { L1: { best: 0.85, tries: 2, at } }
import { LEVELS, levelById, levelIndex, nextLevel } from '../data/levels/index.js'

export const currentLevel = (profile) => levelById(profile?.level)

// A level is open when it is the first one, when the level before it was passed, or when it was passed itself.
export function levelUnlocked(profile, lv) {
  const i = levelIndex(lv.id)
  if (i === 0 || lv.id === profile?.level) return true
  const passed = profile?.levelsPassed ?? []
  return passed.includes(lv.id) || passed.includes(LEVELS[i - 1].id)
}
export const levelPassed = (profile, lv) => (profile?.levelsPassed ?? []).includes(lv.id)
// A level that has no places yet (still being written) is shown as "em breve".
export const levelReady = (lv) => lv.worlds.length > 0 && !lv.draft

export const lessonsOf = (lv) => lv.worlds.flatMap((w) => w.levels)
export const levelStars = (profile, lv) => lessonsOf(lv).reduce((n, l) => n + (profile?.stars?.[l.id] ?? 0), 0)
export const placeDone = (profile, w) => w.levels.every((l) => (profile?.stars?.[l.id] ?? 0) > 0)
export const placesDone = (profile, lv) => lv.worlds.filter((w) => placeDone(profile, w)).length

// The level test. "ready": all places done and the average of stars reached (pass with exam.pass).
// Without that, the child can still try it to skip the level (placement), with exam.skipPass.
export function examState(profile, lv) {
  const lessons = lessonsOf(lv).length || 1
  const stars = levelStars(profile, lv)
  const avg = stars / lessons
  const allPlaces = placesDone(profile, lv) === lv.worlds.length && lv.worlds.length > 0
  const ready = allPlaces && avg >= lv.exam.minAvg
  // stars still missing to reach the average (redo the weakest lessons)
  const starsToGo = Math.max(0, Math.ceil(lv.exam.minAvg * lessons - stars))
  return {
    ready, allPlaces, avg, starsToGo,
    passMark: ready ? lv.exam.pass : lv.exam.skipPass,
    best: profile?.exams?.[lv.id]?.best ?? null,
    tries: profile?.exams?.[lv.id]?.tries ?? 0,
    passed: levelPassed(profile, lv),
  }
}

// Result of a test: the profile after it. Passing opens the next level and moves the child there.
export function applyExam(profile, lv, score, passMark) {
  const prev = profile.exams?.[lv.id]
  const best = Math.max(prev?.best ?? 0, score)
  const exams = { ...(profile.exams ?? {}), [lv.id]: { best, tries: (prev?.tries ?? 0) + 1, at: new Date().toISOString() } }
  const pass = score >= passMark
  if (!pass) return { profile: { ...profile, exams }, pass, first: false }
  const first = !levelPassed(profile, lv)
  const levelsPassed = first ? [...(profile.levelsPassed ?? []), lv.id] : profile.levelsPassed
  const next = nextLevel(lv.id)
  // move up only if the child was playing this level (passing an old level again keeps them where they are)
  const level = next && levelReady(next) && profile.level === lv.id ? next.id : profile.level
  return { profile: { ...profile, exams, levelsPassed, level }, pass, first, next }
}

// Highest level the child can play (used when an old save has no level yet).
export const highestOpen = (profile) => [...LEVELS].reverse().find((lv) => levelReady(lv) && levelUnlocked(profile, lv)) ?? LEVELS[0]

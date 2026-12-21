// All levels of the game, in order. To add a level: write src/data/levels/lN/index.js
// (see CONTENT-GUIDE.md), import it here and add it to the list. Nothing else needs to change.
import L1 from './l1/index.js'
import L2 from './l2/index.js'
import L3 from './l3/index.js'
import L4 from './l4/index.js'
import L5 from './l5/index.js'

// How hard the games are in each level (by order). A level can override any value in `difficulty`.
//   ptHint      Portuguese translation on screen: 'always' | 'afterMiss' (after a wrong answer) | 'hint' (only on the 💡 button)
//   choices     options in picture/word picks · similar: distractors that look or sound alike
//   typing      spelling with the keyboard instead of letter tiles · typeHint: show first letter and size
//   audioRate   speed of the English voice · rushSeconds: time of the "Corrida"
//   grid        word search size · diagonal / reverse: words in diagonal or backwards
export const DIFFICULTY = [
  { ptHint: 'always', choices: 4, similar: false, typing: false, typeHint: true, audioRate: 0.85, rushSeconds: 90, grid: 8, diagonal: false, reverse: false },
  { ptHint: 'always', choices: 4, similar: false, typing: false, typeHint: true, audioRate: 0.9, rushSeconds: 75, grid: 10, diagonal: false, reverse: false },
  { ptHint: 'afterMiss', choices: 6, similar: true, typing: true, typeHint: true, audioRate: 1, rushSeconds: 60, grid: 10, diagonal: true, reverse: false },
  { ptHint: 'hint', choices: 6, similar: true, typing: true, typeHint: false, audioRate: 1, rushSeconds: 60, grid: 12, diagonal: true, reverse: false },
  { ptHint: 'hint', choices: 6, similar: true, typing: true, typeHint: false, audioRate: 1, rushSeconds: 45, grid: 12, diagonal: true, reverse: true },
]

// The level test ("Prova do nível"): questions, share of right answers to pass, and the stars needed to try.
//   minAvg: average stars per lesson to unlock the test · skipPass: to pass without finishing the places (placement)
export const EXAM = { questions: 20, pass: 0.8, skipPass: 0.9, minAvg: 2 }
export const REWARD = { points: 150 }

const fill = (lv) => {
  const d = DIFFICULTY[Math.min(lv.order, DIFFICULTY.length) - 1]
  return {
    stories: [], dialogues: [], grammar: [],
    ...lv,
    difficulty: { ...d, ...(lv.difficulty ?? {}) },
    exam: { ...EXAM, ...(lv.exam ?? {}) },
    reward: { ...REWARD, ...(lv.reward ?? {}) },
  }
}

export const LEVELS = [L1, L2, L3, L4, L5].map(fill).sort((a, b) => a.order - b.order)
export const FIRST_LEVEL = LEVELS[0].id
export const levelById = (id) => LEVELS.find((l) => l.id === id) ?? LEVELS[0]
export const levelIndex = (id) => Math.max(0, LEVELS.findIndex((l) => l.id === id))
export const nextLevel = (id) => LEVELS[levelIndex(id) + 1] ?? null

// Which level a lesson or a place belongs to (lesson ids are unique in the whole game).
export const LESSON_LEVEL = {}
export const WORLD_LEVEL = {}
LEVELS.forEach((lv) => lv.worlds.forEach((wd) => {
  WORLD_LEVEL[wd.id] = lv.id
  wd.levels.forEach((ls) => (LESSON_LEVEL[ls.id] = lv.id))
}))

// Full sentence text for a gap item (used for audio and answers)
export const gapFull = (gp) => gp.text.replace('___', gp.answer)

// Everything a child can miss, from every level (practice mode, spaced review, parents' report).
// level: where it was taught first.
export const INDEX = (() => {
  const idx = {}
  const put = (k, v) => !idx[k] && (idx[k] = v)
  LEVELS.forEach((lv) => lv.worlds.forEach((wd) => wd.levels.forEach((ls) => {
    ;[...(ls.pool ?? []), ...(ls.review ?? [])].forEach((it) => put(it.en, { type: 'word', item: it, level: lv.id }))
    ;(ls.sentences ?? []).forEach((it) => put(it.words.join(' '), { type: 'sentence', item: it, level: lv.id }))
    ;(ls.gaps ?? []).forEach((it) => put(gapFull(it), { type: 'gap', item: it, level: lv.id }))
  })))
  return idx
})()
// Mistakes that the practice round can train: only words, sentences and gaps (in INDEX).
// Misses in mini games, stories, dialogues and grammar builds have no practice challenge.
export const practiceKeys = (mistakes) =>
  Object.entries(mistakes ?? {})
    .filter(([k, n]) => n > 0 && INDEX[k])
    .sort((a, b) => b[1] - a[1])
    .map(([k]) => k)
export const ALL_WORDS = Object.values(INDEX).filter((x) => x.type === 'word').map((x) => x.item)

// The words, sentences and gaps of one level.
export function levelContent(lv) {
  const words = []
  const sentences = []
  const gaps = []
  const seen = new Set()
  lv.worlds.forEach((wd) => wd.levels.forEach((ls) => {
    ;(ls.pool ?? []).forEach((it) => !seen.has(it.en) && seen.add(it.en) && words.push(it))
    ;(ls.sentences ?? []).forEach((it) => !seen.has(it.words.join(' ')) && seen.add(it.words.join(' ')) && sentences.push(it))
    ;(ls.gaps ?? []).forEach((it) => !seen.has(gapFull(it)) && seen.add(gapFull(it)) && gaps.push(it))
  }))
  return { words, sentences, gaps }
}

// Every text the game can speak (used by the audio generator)
export const ALL_SPEECH = [
  ...Object.keys(INDEX),
  ...LEVELS.flatMap((lv) => [
    ...lv.dialogues.flatMap((d) => d.lines.map((l) => l.en)),
    ...lv.stories.flatMap((st) => st.panels.map((p) => p.en)),
    ...lv.grammar.flatMap((st) => (st.build ?? []).map((b) => b.words.join(' ') + (b.end ?? ''))),
  ]),
]

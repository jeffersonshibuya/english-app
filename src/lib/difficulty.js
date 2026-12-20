// How hard the games are right now: the `difficulty` of the level being played
// (src/data/levels/index.js, DIFFICULTY). App provides it (components/DifficultyProvider);
// any challenge or game reads it with useDifficulty(). Without a provider: level 1.
import { createContext, useContext, useState } from 'react'
import { DIFFICULTY } from '../data/levels/index.js'

export const DifficultyContext = createContext(DIFFICULTY[0])
export const useDifficulty = () => useContext(DifficultyContext)

// Items answered wrong in this session (by their English text). The lesson repeats a missed
// item at the end, so with ptHint 'afterMiss' the Portuguese is already there the second time.
const missed = new Set()

// Should the Portuguese translation of an item be on screen?
//   key:  the item's English text (same item = same key, also on the retry)
//   mode: overrides the level's ptHint (some exercises need the translation as their prompt)
// Returns { show, reveal, miss }: reveal() is the 💡 button, miss() is called on a wrong answer
// (it also shows the translation right away, so the child learns what it meant).
export function usePtHint(key, mode) {
  const { ptHint } = useDifficulty()
  const m = mode ?? ptHint
  const [openFor, setOpenFor] = useState(null) // key it was opened for: a new item starts closed
  const show = m === 'always' || openFor === key || (m === 'afterMiss' && missed.has(key))
  return {
    show,
    reveal: () => setOpenFor(key),
    miss: () => {
      missed.add(key)
      setOpenFor(key)
    },
  }
}

// Letters a child mixes up with `ch` (sound or shape alike): other vowels for a vowel.
// Used for harder distractors when difficulty.similar is on.
const NEAR = { b: 'dp', d: 'bt', p: 'bq', q: 'p', m: 'n', n: 'mh', c: 'ks', k: 'c', s: 'cz', z: 's', f: 'v', v: 'fw', w: 'v', g: 'jq', j: 'g', t: 'd', l: 'ri', r: 'l', h: 'n', x: 'ks', y: 'i' }
export const lookAlike = (ch) => {
  const c = ch.toLowerCase()
  return 'aeiou'.includes(c) ? 'aeiou'.replace(c, '') : (NEAR[c] ?? '')
}

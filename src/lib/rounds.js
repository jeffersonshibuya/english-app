// Rounds for the listening dialogues and the grammar ladder ("Montar frases").
import { shuffle } from './util'
import { grammarRound } from './grammar'
import { levelStars } from './levels'

// A listening round: hear the dialogue, then answer its questions.
export const dialogueQueue = (d) => [
  { kind: 'dialogue', item: d, key: 'listen' },
  ...d.questions.map((q, i) => ({ kind: 'dialogueq', item: { dialogue: d, q }, options: shuffle(q.options), key: `q${i}` })),
]

// "Montar frases" round: the grammar ladder of the level being played, climbed with the stars won in it.
export const grammarQueue = (profile, lv, n = 8) => grammarRound(lv.grammar, levelStars(profile, lv), n).map((c, i) => ({ ...c, key: `${i}` }))

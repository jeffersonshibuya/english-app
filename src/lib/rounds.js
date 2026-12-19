// Rounds for the listening dialogues and the grammar ladder ("Montar frases").
import { shuffle } from './util'
import { grammarRound } from '../data/grammar'

// A listening round: hear the dialogue, then answer its questions.
export const dialogueQueue = (d) => [
  { kind: 'dialogue', item: d, key: 'listen' },
  ...d.questions.map((q, i) => ({ kind: 'dialogueq', item: { dialogue: d, q }, options: shuffle(q.options), key: `q${i}` })),
]

const totalStars = (profile) => Object.values(profile?.stars ?? {}).reduce((a, b) => a + b, 0)

// "Montar frases" round: grammar ladder by the child's stars (drag the words, pick the verb form).
export const grammarQueue = (profile, n = 8) => grammarRound(totalStars(profile), n).map((c, i) => ({ ...c, key: `${i}` }))

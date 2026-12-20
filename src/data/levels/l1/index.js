// Level 1 · Explorador (Pre-A1): the first journey through town.
// Lesson ids here (w0l1 ... w8l6) are the original ones: they are in every saved game, never change them.
import { WORLDS } from './worlds.js'
import { GRAMMAR_STEPS } from './grammar.js'
import { STORIES } from './stories.js'
import { DIALOGUES } from './dialogues.js'

export default {
  id: 'L1',
  order: 1,
  title: 'Explorador',
  badge: '🧭',
  color: '#7c4dff',
  cefr: 'Pre-A1',
  goal: 'Se apresentar e montar frases de 3 a 5 palavras',
  can: 'My sister likes apples.',
  topics: ['cumprimentos', 'animais', 'família', 'casa', 'comida', 'cores', 'escola', 'números', 'rotina', 'sentimentos', 'roupas', 'tempo', 'corpo', 'cidade'],
  worlds: WORLDS,
  grammar: GRAMMAR_STEPS,
  stories: STORIES,
  dialogues: DIALOGUES,
  // the test uses only the first 4 grammar steps (present, can, there is, -ing); the rest of the ladder is extra practice
  exam: { grammarSteps: 4 },
}

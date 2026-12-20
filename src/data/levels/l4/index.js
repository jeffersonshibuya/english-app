// Level 4 · Herói (A2): telling what happened, with sentences of 8 to 12 words linked by and, but, because.
// Ids (L4, l4-..., l4g1...) are in the saves: never change them.
import { WORLDS } from './places.js'
import { GRAMMAR } from './grammar.js'
import { DIALOGUES } from './dialogues.js'
import { STORIES } from './stories.js'

export default {
  id: 'L4',
  order: 4,
  title: 'Herói',
  badge: '🦸',
  color: '#e53935',
  cefr: 'A2',
  goal: 'Contar o que aconteceu, com frases de 8 a 12 palavras ligadas por and, but e because',
  can: 'Yesterday I went to the beach because it was hot.',
  topics: ['férias', 'museu', 'profissões', 'acampamento', 'lendas', 'ciência e tecnologia', 'festas', 'fazenda', 'passado', 'histórias'],
  worlds: WORLDS,
  grammar: GRAMMAR,
  dialogues: DIALOGUES,
  stories: STORIES,
  homeMissions: [
    ['🗣️', 'No jantar, conte em inglês 3 coisas que você fez hoje: "Today I went to school, played soccer and ate pasta."'],
    ['📅', 'Conte para alguém da família o que você fez ontem, usando and, but ou because: "Yesterday I stayed home because it was rainy."'],
    ['❓', 'Faça 3 perguntas no passado para alguém de casa: "Did you work yesterday? What did you eat for lunch?"'],
    ['📸', 'Escolha uma foto antiga da família e conte em inglês: "This was my birthday. I was five. We ate a big cake."'],
    ['🚫', 'Diga 3 coisas que você NÃO fez no fim de semana: "I didn\'t go to the beach. I didn\'t watch TV."'],
    ['👴', 'Pergunte a um avô ou avó como era a vida quando eram crianças e conte em inglês: "When Grandma was a kid, she..."'],
    ['📖', 'Invente uma lenda curta com First, Then, After that e Finally, e conte para alguém de casa.'],
    ['✍️', 'Escreva um diário em inglês hoje à noite: 3 frases sobre o seu dia, cada uma com 8 palavras ou mais.'],
    ['🧑‍🚒', 'Escolha alguém da família e conte o que essa pessoa fez no trabalho ou na escola ontem: "My mom helped..."'],
    ['🔁', 'Diga 6 verbos no presente e no passado para alguém de casa: go → went, eat → ate, see → saw, buy → bought...'],
  ],
}

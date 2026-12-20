// Content for the arcade games: the spelling bee ladder and the timed "race" games.
import { ALL_WORDS } from './levels/index.js'

const w = (en, pt, emoji) => ({ en, pt, emoji })
const single = (x) => /^[a-z]+$/.test(x.en)
const byLen = (min, max) => ALL_WORDS.filter((x) => single(x) && x.en.length >= min && x.en.length <= max)

// Spelling bee: one step per word, from short words to tricky ones.
// Steps 1-4 use the game's own words (what the kids already practiced); steps 5-10 are spelling traps.
export const BEE_STEPS = [
  { title: '3 letras', words: byLen(3, 3) },
  { title: '4 letras', words: byLen(4, 4) },
  { title: '5 letras', words: byLen(5, 5) },
  { title: '6 ou 7 letras', words: byLen(6, 7) },
  {
    title: 'Letras dobradas',
    tip: 'Atenção às letras repetidas: pp, bb, ll, tt…',
    words: [w('apple', 'maçã', '🍎'), w('rabbit', 'coelho', '🐰'), w('happy', 'feliz', '😄'), w('dinner', 'jantar', '🍽️'), w('coffee', 'café', '☕'), w('balloon', 'balão', '🎈'), w('yellow', 'amarelo', '💛'), w('summer', 'verão', '🏖️'), w('letter', 'carta', '✉️'), w('kitten', 'gatinho', '🐱'), w('dress', 'vestido', '👗'), w('grass', 'grama', '🌱')],
  },
  {
    title: 'Letras mudas',
    tip: 'Tem letra que não se fala: k em knife, w em write, b em lamb…',
    words: [w('knife', 'faca', '🔪'), w('write', 'escrever', '✍️'), w('lamb', 'cordeiro', '🐑'), w('knee', 'joelho', '🦵'), w('ghost', 'fantasma', '👻'), w('listen', 'escutar', '👂'), w('thumb', 'polegar', '👍'), w('castle', 'castelo', '🏰'), w('island', 'ilha', '🏝️'), w('know', 'saber', '🧠'), w('hour', 'hora', '⏰'), w('wrong', 'errado', '❌')],
  },
  {
    title: 'Final -tion',
    tip: 'O som "xân" no fim quase sempre se escreve -tion.',
    words: [w('station', 'estação', '🚉'), w('vacation', 'férias', '🏖️'), w('question', 'pergunta', '❓'), w('lotion', 'loção', '🧴'), w('action', 'ação', '🎬'), w('invitation', 'convite', '💌'), w('television', 'televisão', '📺'), w('nation', 'nação', '🏳️')],
  },
  {
    title: 'Plurais diferentes',
    tip: 'Alguns plurais não terminam em -s.',
    words: [w('children', 'crianças', '🧒'), w('mice', 'ratos', '🐭'), w('teeth', 'dentes', '🦷'), w('feet', 'pés', '🦶'), w('women', 'mulheres', '👩'), w('men', 'homens', '👨'), w('people', 'pessoas', '👥'), w('leaves', 'folhas', '🍂'), w('knives', 'facas', '🔪'), w('geese', 'gansos', '🪿')],
  },
  {
    title: 'Palavras longas',
    words: [w('butterfly', 'borboleta', '🦋'), w('beautiful', 'bonito(a)', '🌸'), w('tomorrow', 'amanhã', '📅'), w('chocolate', 'chocolate', '🍫'), w('breakfast', 'café da manhã', '🥞'), w('different', 'diferente', '🔀'), w('together', 'juntos', '🤝'), w('umbrella', 'guarda-chuva', '☂️'), w('hospital', 'hospital', '🏥'), w('elephant', 'elefante', '🐘')],
  },
  {
    title: 'Desafio final',
    tip: 'As mais traiçoeiras do inglês!',
    words: [w('Wednesday', 'quarta-feira', '📆'), w('February', 'fevereiro', '❄️'), w('friend', 'amigo(a)', '🧑‍🤝‍🧑'), w('because', 'porque', '💡'), w('laugh', 'rir', '😂'), w('enough', 'suficiente', '✋'), w('through', 'através', '🚪'), w('thought', 'pensou', '💭'), w('science', 'ciência', '🔬'), w('library', 'biblioteca', '📚')],
  },
]

// Timed games: words grouped by category.
export const CATEGORIES = [
  {
    id: 'animals', pt: 'Animais', icon: '🐾', color: '#ffb74d',
    words: [w('cat', 'gato', '🐱'), w('dog', 'cachorro', '🐶'), w('bird', 'pássaro', '🐦'), w('fish', 'peixe', '🐟'), w('horse', 'cavalo', '🐴'), w('rabbit', 'coelho', '🐰'), w('lion', 'leão', '🦁'), w('monkey', 'macaco', '🐵'), w('frog', 'sapo', '🐸'), w('duck', 'pato', '🦆'), w('cow', 'vaca', '🐮'), w('pig', 'porco', '🐷')],
  },
  {
    id: 'food', pt: 'Comida', icon: '🍽️', color: '#81c784',
    words: [w('apple', 'maçã', '🍎'), w('bread', 'pão', '🍞'), w('cheese', 'queijo', '🧀'), w('egg', 'ovo', '🥚'), w('banana', 'banana', '🍌'), w('pizza', 'pizza', '🍕'), w('milk', 'leite', '🥛'), w('cake', 'bolo', '🍰'), w('rice', 'arroz', '🍚'), w('carrot', 'cenoura', '🥕'), w('grapes', 'uvas', '🍇'), w('cookie', 'biscoito', '🍪')],
  },
  {
    id: 'clothes', pt: 'Roupas', icon: '👕', color: '#64b5f6',
    words: [w('shirt', 'camiseta', '👕'), w('dress', 'vestido', '👗'), w('shoes', 'sapatos', '👟'), w('hat', 'chapéu', '🎩'), w('socks', 'meias', '🧦'), w('pants', 'calça', '👖'), w('coat', 'casaco', '🧥'), w('scarf', 'cachecol', '🧣'), w('gloves', 'luvas', '🧤'), w('cap', 'boné', '🧢'), w('tie', 'gravata', '👔'), w('boots', 'botas', '🥾')],
  },
  {
    id: 'actions', pt: 'Ações', icon: '🏃', color: '#ba68c8',
    words: [w('run', 'correr', '🏃'), w('jump', 'pular', '🦘'), w('swim', 'nadar', '🏊'), w('eat', 'comer', '😋'), w('sleep', 'dormir', '😴'), w('read', 'ler', '📖'), w('dance', 'dançar', '💃'), w('sing', 'cantar', '🎤'), w('write', 'escrever', '✍️'), w('cook', 'cozinhar', '🧑‍🍳'), w('play', 'brincar', '⚽'), w('drink', 'beber', '🥤')],
  },
]
export const RUSH_WORDS = CATEGORIES.flatMap((c) => c.words.map((x) => ({ ...x, cat: c.id })))

export const RUSH_MODES = [
  { id: 'match', icon: '🎯', title: 'Ligue a figura', desc: 'Arraste cada palavra até a figura certa' },
  { id: 'sort', icon: '🧺', title: 'Cada um no seu cesto', desc: 'Arraste a palavra para o grupo certo' },
  { id: 'catch', icon: '🫧', title: 'Pegue a palavra', desc: 'Toque na bolha com a palavra da figura antes que ela caia' },
]
export const RUSH_SECONDS = 60

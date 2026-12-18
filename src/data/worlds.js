// All game content. Each world has 6 levels; each level has a plan of challenge kinds.
//   listen   - hear the word, pick the picture
//   tiles    - tap letters to spell (single words only)
//   type     - type the word
//   verb     - watch the animation, pick the verb (items need `anim`)
//   sentence - build the sentence with word blocks
//   gap      - pick the missing word in a sentence (grammar)
import { WORLD1, ANIMALS_1, ANIMALS_2, VERBS_1, VERBS_2, SENTENCES } from './world1.js'

const w = (en, pt, emoji, extra = {}) => ({ en, pt, emoji, ...extra })
const s = (text, pt, emoji, anim = 'bounce', prop) => ({ words: text.split(' '), pt, emoji, anim, prop })
// gap: text uses ___ for the blank; answer is the right word; options include it
const g = (text, answer, options, pt, emoji) => ({ text, answer, options, pt, emoji })

/* ---------- World 2: Family & Home ---------- */
const FAMILY = [
  w('mother', 'mãe', '👩'), w('father', 'pai', '👨'), w('sister', 'irmã', '👧'), w('brother', 'irmão', '👦'),
  w('grandma', 'avó', '👵'), w('grandpa', 'avô', '👴'), w('baby', 'bebê', '👶'),
]
const HOME = [
  w('house', 'casa', '🏠'), w('bed', 'cama', '🛏️'), w('door', 'porta', '🚪'), w('window', 'janela', '🪟'),
  w('chair', 'cadeira', '🪑'), w('sofa', 'sofá', '🛋️'), w('lamp', 'lâmpada', '💡'), w('bathtub', 'banheira', '🛁'),
]
const FAMILY_GAPS = [
  g('___ is my father.', 'He', ['He', 'She'], 'Ele é meu pai.', '👨'),
  g('___ is my grandma.', 'She', ['He', 'She'], 'Ela é minha avó.', '👵'),
  g('This is ___ house.', 'my', ['my', 'me', 'I'], 'Esta é minha casa.', '🏠'),
  g('She ___ my sister.', 'is', ['is', 'are', 'am'], 'Ela é minha irmã.', '👧'),
  g('They ___ my brothers.', 'are', ['is', 'are', 'am'], 'Eles são meus irmãos.', '👦👦'),
  g('I ___ the baby.', 'am', ['is', 'are', 'am'], 'Eu sou o bebê.', '👶'),
  g('The cat is ___ the bed.', 'on', ['on', 'in', 'at'], 'O gato está em cima da cama.', '🐱🛏️'),
  g('The fish is ___ the water.', 'in', ['on', 'in', 'at'], 'O peixe está na água.', '🐟💧'),
]
const FAMILY_SENT = [
  s('This is my house', 'Esta é minha casa', '🏠'),
  s('I love my family', 'Eu amo minha família', '👨‍👩‍👧‍👦'),
  s('My sister is happy', 'Minha irmã está feliz', '👧', 'dance'),
  s('My grandpa is sleeping', 'Meu avô está dormindo', '👴', 'sleep', '💤'),
  s('The baby is eating', 'O bebê está comendo', '👶', 'eat', '🍼'),
  s('He is my brother', 'Ele é meu irmão', '👦'),
]
const WORLD2 = {
  id: 'w2', title: 'Family & Home', subtitle: 'Família e Casa', emoji: '🏠', theme: 'home',
  deco: ['🌷', '🏡', '🐕', '🌻'],
  levels: [
    { id: 'w2l1', title: 'Família', icon: '👨‍👩‍👧', pool: FAMILY, review: ANIMALS_1, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'tiles', 'fix'] },
    { id: 'w2l2', title: 'Casa', icon: '🛋️', pool: HOME, review: FAMILY, plan: ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'] },
    { id: 'w2l3', title: 'He, She, My', icon: '🧩', gaps: FAMILY_GAPS, pool: FAMILY, plan: ['gap', 'gap', 'listen', 'gap', 'gap', 'tiles', 'gap', 'gap'] },
    { id: 'w2l4', title: 'Soletrando', icon: '✏️', pool: [...FAMILY, ...HOME], plan: ['wordsearch', 'type', 'complete', 'fix', 'listen', 'type', 'crossword', 'fix'] },
    { id: 'w2l5', title: 'Frases', icon: '💬', sentences: FAMILY_SENT, gaps: FAMILY_GAPS, pool: FAMILY, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: 'w2l6', title: 'Desafio', icon: '🏆', sentences: FAMILY_SENT, gaps: FAMILY_GAPS, pool: [...FAMILY, ...HOME], plan: ['listen', 'type', 'gap', 'sentence', 'type', 'gap', 'dictation', 'type', 'gap', 'dictation', 'fix', 'crossword'] },
  ],
}

/* ---------- World 3: Food & Colors ---------- */
const FOOD = [
  w('apple', 'maçã', '🍎'), w('banana', 'banana', '🍌'), w('bread', 'pão', '🍞'), w('cheese', 'queijo', '🧀'),
  w('milk', 'leite', '🥛'), w('egg', 'ovo', '🥚'), w('pizza', 'pizza', '🍕'), w('cake', 'bolo', '🍰'),
  w('carrot', 'cenoura', '🥕'), w('rice', 'arroz', '🍚'), w('water', 'água', '💧'), w('juice', 'suco', '🧃'),
]
const COLORS = [
  w('red', 'vermelho', '🔴'), w('blue', 'azul', '🔵'), w('green', 'verde', '🟢'), w('yellow', 'amarelo', '🟡'),
  w('orange', 'laranja', '🟠'), w('purple', 'roxo', '🟣'), w('black', 'preto', '⚫'), w('white', 'branco', '⚪'),
  w('brown', 'marrom', '🟤'), w('pink', 'rosa', '🩷'),
]
const FOOD_GAPS = [
  g('I ___ bananas.', 'like', ['like', 'likes'], 'Eu gosto de bananas.', '😋🍌'),
  g('She ___ cake.', 'likes', ['like', 'likes'], 'Ela gosta de bolo.', '👧🍰'),
  g('The apple is ___.', 'red', ['red', 'blue', 'green'], 'A maçã é vermelha.', '🍎'),
  g('The banana is ___.', 'yellow', ['purple', 'yellow', 'black'], 'A banana é amarela.', '🍌'),
  g('The carrot is ___.', 'orange', ['pink', 'white', 'orange'], 'A cenoura é laranja.', '🥕'),
  g("I don't ___ milk.", 'like', ['like', 'likes'], 'Eu não gosto de leite.', '🙅🥛'),
  g('___ you like pizza?', 'Do', ['Do', 'Does', 'Is'], 'Você gosta de pizza?', '🍕❓'),
  g('___ he like cheese?', 'Does', ['Do', 'Does', 'Are'], 'Ele gosta de queijo?', '👦🧀'),
]
const FOOD_SENT = [
  s('I like pizza', 'Eu gosto de pizza', '🍕', 'eat'),
  s("I don't like milk", 'Eu não gosto de leite', '🥛', 'wiggle'),
  s('The apple is red', 'A maçã é vermelha', '🍎'),
  s('Do you like cake?', 'Você gosta de bolo?', '🍰'),
  s('She likes bananas', 'Ela gosta de bananas', '🍌', 'eat'),
  s('I am hungry', 'Eu estou com fome', '🤤', 'wiggle'),
]
const WORLD3 = {
  id: 'w3', title: 'Food & Colors', subtitle: 'Comida e Cores', emoji: '🍎', theme: 'food',
  deco: ['🍓', '🍉', '🧁', '🍭'],
  levels: [
    { id: 'w3l1', title: 'Comida', icon: '🍕', pool: FOOD, review: HOME, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'tiles', 'fix'] },
    { id: 'w3l2', title: 'Cores', icon: '🎨', pool: COLORS, review: FOOD, plan: ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'] },
    { id: 'w3l3', title: 'Like / Likes', icon: '😋', gaps: FOOD_GAPS, pool: FOOD, plan: ['gap', 'gap', 'listen', 'gap', 'gap', 'type', 'gap', 'gap'] },
    { id: 'w3l4', title: 'Soletrando', icon: '✏️', pool: [...FOOD, ...COLORS], plan: ['wordsearch', 'type', 'complete', 'fix', 'listen', 'type', 'crossword', 'fix'] },
    { id: 'w3l5', title: 'Frases', icon: '💬', sentences: FOOD_SENT, gaps: FOOD_GAPS, pool: FOOD, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: 'w3l6', title: 'Desafio', icon: '🏆', sentences: FOOD_SENT, gaps: FOOD_GAPS, pool: [...FOOD, ...COLORS], plan: ['listen', 'type', 'gap', 'sentence', 'type', 'gap', 'dictation', 'type', 'gap', 'dictation', 'fix', 'crossword'] },
  ],
}

/* ---------- World 4: School & Numbers ---------- */
const SCHOOL = [
  w('pencil', 'lápis', '✏️'), w('book', 'livro', '📕'), w('backpack', 'mochila', '🎒'), w('scissors', 'tesoura', '✂️'),
  w('ruler', 'régua', '📏'), w('crayon', 'giz de cera', '🖍️'), w('teacher', 'professor(a)', '🧑‍🏫'), w('school', 'escola', '🏫'),
  w('computer', 'computador', '💻'), w('notebook', 'caderno', '📓'),
]
const NUM_1 = [
  w('one', 'um', '1️⃣'), w('two', 'dois', '2️⃣'), w('three', 'três', '3️⃣'), w('four', 'quatro', '4️⃣'), w('five', 'cinco', '5️⃣'),
  w('six', 'seis', '6️⃣'), w('seven', 'sete', '7️⃣'), w('eight', 'oito', '8️⃣'), w('nine', 'nove', '9️⃣'), w('ten', 'dez', '🔟'),
]
const NUM_2 = [
  w('eleven', 'onze', '11'), w('twelve', 'doze', '12'), w('thirteen', 'treze', '13'), w('fourteen', 'catorze', '14'),
  w('fifteen', 'quinze', '15'), w('sixteen', 'dezesseis', '16'), w('seventeen', 'dezessete', '17'),
  w('eighteen', 'dezoito', '18'), w('nineteen', 'dezenove', '19'), w('twenty', 'vinte', '20'),
]
const SCHOOL_GAPS = [
  g('I ___ a pencil.', 'have', ['have', 'has'], 'Eu tenho um lápis.', '🙋✏️'),
  g('He ___ a backpack.', 'has', ['have', 'has'], 'Ele tem uma mochila.', '👦🎒'),
  g('She ___ two books.', 'has', ['have', 'has'], 'Ela tem dois livros.', '👧📕📕'),
  g('We ___ a new teacher.', 'have', ['have', 'has'], 'Nós temos uma professora nova.', '🧑‍🏫'),
  g('I have ___ crayons.', 'three', ['two', 'three', 'four'], 'Eu tenho três gizes.', '🖍️🖍️🖍️'),
  g('How ___ are you?', 'old', ['old', 'many', 'much'], 'Quantos anos você tem?', '🎂'),
  g('I am ___ years old.', 'nine', ['nine', 'ten', 'eight'], 'Eu tenho nove anos.', '9️⃣🎂'),
  g('Open ___ book.', 'your', ['you', 'your', 'yours'], 'Abra o seu livro.', '📖'),
]
const SCHOOL_SENT = [
  s('I have a red pencil', 'Eu tenho um lápis vermelho', '✏️'),
  s('He has two books', 'Ele tem dois livros', '📚'),
  s('How old are you?', 'Quantos anos você tem?', '🎂', 'wiggle'),
  s('I am ten years old', 'Eu tenho dez anos', '🔟', 'jump'),
  s('Open your book', 'Abra o seu livro', '📖', 'read'),
  s('My teacher is nice', 'Minha professora é legal', '🧑‍🏫', 'dance'),
]
const WORLD4 = {
  id: 'w4', title: 'School & Numbers', subtitle: 'Escola e Números', emoji: '🏫', theme: 'school',
  deco: ['📚', '🚌', '🍎', '⭐'],
  levels: [
    { id: 'w4l1', title: 'Escola', icon: '🎒', pool: SCHOOL, review: COLORS, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'tiles', 'fix'] },
    { id: 'w4l2', title: 'Números 1-10', icon: '🔢', pool: NUM_1, plan: ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'] },
    { id: 'w4l3', title: 'Números 11-20', icon: '🔟', pool: NUM_2, review: NUM_1, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'type', 'fix'] },
    { id: 'w4l4', title: 'Have / Has', icon: '🧩', gaps: SCHOOL_GAPS, pool: SCHOOL, plan: ['gap', 'gap', 'listen', 'gap', 'gap', 'type', 'gap', 'gap'] },
    { id: 'w4l5', title: 'Frases', icon: '💬', sentences: SCHOOL_SENT, gaps: SCHOOL_GAPS, pool: SCHOOL, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: 'w4l6', title: 'Desafio', icon: '🏆', sentences: SCHOOL_SENT, gaps: SCHOOL_GAPS, pool: [...SCHOOL, ...NUM_1, ...NUM_2], plan: ['listen', 'type', 'gap', 'sentence', 'type', 'gap', 'dictation', 'type', 'gap', 'dictation', 'fix', 'crossword'] },
  ],
}

/* ---------- World 5: My Day (present simple) ---------- */
const ROUTINE = [
  w('wake up', 'acordar', '⏰', { anim: 'wiggle' }), w('brush my teeth', 'escovar os dentes', '🪥', { anim: 'brush' }),
  w('take a shower', 'tomar banho', '🚿', { anim: 'swim' }), w('have breakfast', 'tomar café da manhã', '🥣', { anim: 'eat' }),
  w('go to school', 'ir para a escola', '🚌', { anim: 'walk' }), w('do my homework', 'fazer a lição de casa', '📝', { anim: 'read' }),
  w('play', 'brincar / jogar', '⚽', { anim: 'jump' }), w('go to bed', 'ir para a cama', '🛌', { anim: 'sleep', prop: '💤' }),
]
const DAYS = [
  w('Monday', 'segunda-feira', 'Segunda'), w('Tuesday', 'terça-feira', 'Terça'), w('Wednesday', 'quarta-feira', 'Quarta'),
  w('Thursday', 'quinta-feira', 'Quinta'), w('Friday', 'sexta-feira', 'Sexta'), w('Saturday', 'sábado', 'Sábado'), w('Sunday', 'domingo', 'Domingo'),
]
const VERBS_3 = [
  w('cook', 'cozinhar', '🍳', { anim: 'eat' }), w('write', 'escrever', '✍️', { anim: 'brush' }), w('watch', 'assistir', '📺', { anim: 'read', prop: '👀' }),
  w('ride', 'andar de (bike)', '🚴', { anim: 'run' }), w('draw', 'desenhar', '🎨', { anim: 'brush' }), w('wash', 'lavar', '🧼', { anim: 'wiggle', prop: '🫧' }),
]
const DAY_GAPS = [
  g('She ___ up at seven.', 'wakes', ['wake', 'wakes'], 'Ela acorda às sete.', '👧⏰'),
  g('I ___ to school by bus.', 'go', ['go', 'goes'], 'Eu vou para a escola de ônibus.', '🚌'),
  g('He ___ his teeth.', 'brushes', ['brush', 'brushes'], 'Ele escova os dentes.', '👦🪥'),
  g('They ___ soccer.', 'play', ['play', 'plays'], 'Eles jogam futebol.', '⚽'),
  g('My mom ___ coffee.', 'drinks', ['drink', 'drinks'], 'Minha mãe bebe café.', '👩☕'),
  g('He ___ TV after school.', 'watches', ['watch', 'watches'], 'Ele assiste TV depois da escola.', '📺'),
  g('We ___ breakfast at home.', 'have', ['have', 'has'], 'Nós tomamos café em casa.', '🥣'),
  g('Today is ___.', 'Friday', ['Friday', 'Monday', 'Sunday'], 'Hoje é sexta-feira.', '📅'),
]
const DAY_SENT = [
  s('I wake up at seven', 'Eu acordo às sete', '⏰', 'wiggle'),
  s('She goes to school', 'Ela vai para a escola', '👧', 'walk'),
  s('He plays soccer on Monday', 'Ele joga futebol na segunda', '⚽', 'jump'),
  s('We have breakfast', 'Nós tomamos café da manhã', '🥣', 'eat'),
  s('I go to bed at nine', 'Eu vou dormir às nove', '🛌', 'sleep', '💤'),
  s('My dad cooks dinner', 'Meu pai cozinha o jantar', '🍳', 'eat'),
]
const WORLD5 = {
  id: 'w5', title: 'My Day', subtitle: 'Meu Dia', emoji: '⏰', theme: 'day',
  deco: ['☀️', '🚲', '🌈', '🪁'],
  levels: [
    { id: 'w5l1', title: 'Rotina', icon: '🪥', pool: ROUTINE, plan: ['verb', 'listen', 'verb', 'listen', 'verb', 'listen', 'verb', 'verb'] },
    { id: 'w5l2', title: 'Dias da semana', icon: '📅', pool: DAYS, plan: ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'] },
    { id: 'w5l3', title: 'Ações 3', icon: '🎨', pool: VERBS_3, review: VERBS_2, plan: ['verb', 'tiles', 'verb', 'listen', 'verb', 'complete', 'fix', 'verb'] },
    { id: 'w5l4', title: 'He / She + s', icon: '🧩', gaps: DAY_GAPS, pool: VERBS_3, plan: ['gap', 'gap', 'gap', 'verb', 'gap', 'gap', 'gap', 'gap'] },
    { id: 'w5l5', title: 'Frases', icon: '💬', sentences: DAY_SENT, gaps: DAY_GAPS, pool: ROUTINE, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: 'w5l6', title: 'Desafio', icon: '🏆', sentences: DAY_SENT, gaps: DAY_GAPS, pool: [...VERBS_3, ...VERBS_1, ...VERBS_2], plan: ['verb', 'type', 'gap', 'sentence', 'type', 'gap', 'dictation', 'verb', 'gap', 'dictation', 'fix', 'crossword'] },
  ],
}

/* ---------- World 6: Questions & Feelings ---------- */
const FEELINGS = [
  w('happy', 'feliz', '😀'), w('sad', 'triste', '😢'), w('angry', 'bravo', '😠'), w('tired', 'cansado', '🥱'),
  w('hungry', 'com fome', '🤤'), w('scared', 'com medo', '😱'), w('sick', 'doente', '🤒'), w('cold', 'com frio', '🥶'),
]
const Q_GAPS = [
  g('___ is your name?', 'What', ['What', 'Where', 'Who'], 'Qual é o seu nome?', '📛'),
  g('___ do you live?', 'Where', ['What', 'Where', 'When'], 'Onde você mora?', '🏠📍'),
  g('___ old are you?', 'How', ['How', 'Who', 'What'], 'Quantos anos você tem?', '🎂'),
  g('___ is she? She is my sister.', 'Who', ['Who', 'Where', 'When'], 'Quem é ela? Ela é minha irmã.', '👧'),
  g('___ is your birthday?', 'When', ['When', 'Who', 'How'], 'Quando é o seu aniversário?', '📅🎉'),
  g('___ you like dogs? Yes, I do.', 'Do', ['Do', 'Does', 'Are'], 'Você gosta de cachorros? Sim.', '🐶'),
  g('___ he play soccer? Yes, he does.', 'Does', ['Do', 'Does', 'Is'], 'Ele joga futebol? Sim.', '⚽'),
  g('___ you swim? Yes, I can.', 'Can', ['Can', 'Do', 'Is'], 'Você sabe nadar? Sim.', '🏊'),
  g('How are you? I am ___.', 'tired', ['tired', 'table', 'Tuesday'], 'Como você está? Estou cansado.', '🥱'),
  g('Are you hungry? Yes, I ___.', 'am', ['am', 'is', 'do'], 'Você está com fome? Sim.', '🤤'),
]
const Q_SENT = [
  s('What is your name?', 'Qual é o seu nome?', '📛', 'wiggle'),
  s('My name is Ana', 'Meu nome é Ana', '👧', 'dance'),
  s('Where do you live?', 'Onde você mora?', '🏠'),
  s('I live in Brazil', 'Eu moro no Brasil', '🇧🇷', 'wiggle'),
  s('How are you today?', 'Como você está hoje?', '🙂'),
  s('I am happy today', 'Eu estou feliz hoje', '😀', 'jump'),
  s('Do you like dogs?', 'Você gosta de cachorros?', '🐶', 'run'),
  s('Yes, I do', 'Sim, eu gosto', '👍', 'jump'),
  s('Can you help me?', 'Você pode me ajudar?', '🙋', 'wiggle'),
  s('What time is it?', 'Que horas são?', '⏰', 'wiggle'),
]
const WORLD6 = {
  id: 'w6', title: 'Questions & Feelings', subtitle: 'Perguntas e Sentimentos', emoji: '❓', theme: 'night',
  deco: ['🌙', '⭐', '🪐', '✨'],
  levels: [
    { id: 'w6l1', title: 'Sentimentos', icon: '😀', pool: FEELINGS, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'tiles', 'fix'] },
    { id: 'w6l2', title: 'Perguntas 1', icon: '❓', gaps: Q_GAPS.slice(0, 5), pool: FEELINGS, plan: ['gap', 'gap', 'gap', 'listen', 'gap', 'gap', 'gap', 'gap'] },
    { id: 'w6l3', title: 'Perguntas 2', icon: '🤔', gaps: Q_GAPS.slice(5), pool: FEELINGS, plan: ['gap', 'gap', 'gap', 'type', 'gap', 'gap', 'gap', 'gap'] },
    { id: 'w6l4', title: 'Conversa', icon: '🗨️', sentences: Q_SENT, gaps: Q_GAPS, pool: FEELINGS, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: 'w6l5', title: 'Soletrando', icon: '✏️', pool: [...FEELINGS, ...DAYS, ...NUM_2], plan: ['wordsearch', 'type', 'complete', 'fix', 'listen', 'type', 'crossword', 'fix'] },
    { id: 'w6l6', title: 'Grande final', icon: '👑', sentences: [...Q_SENT, ...DAY_SENT, ...FOOD_SENT], gaps: [...Q_GAPS, ...DAY_GAPS, ...SCHOOL_GAPS], pool: [...FEELINGS, ...FOOD, ...SCHOOL], plan: ['gap', 'sentence', 'type', 'gap', 'dictation', 'listen', 'gap', 'sentence', 'type', 'dictation', 'fix', 'crossword'] },
  ],
}

export const WORLDS = [{ ...WORLD1, theme: 'forest', deco: ['🌳', '🌴', '🌻', '🍄'] }, WORLD2, WORLD3, WORLD4, WORLD5, WORLD6]

// Full sentence text for a gap item (used for audio and answers)
export const gapFull = (gp) => gp.text.replace('___', gp.answer)

// Index of everything a child can miss, for the "practice mistakes" mode.
export const INDEX = (() => {
  const idx = {}
  const words = [ANIMALS_1, ANIMALS_2, VERBS_1, VERBS_2, FAMILY, HOME, FOOD, COLORS, SCHOOL, NUM_1, NUM_2, ROUTINE, DAYS, VERBS_3, FEELINGS].flat()
  words.forEach((it) => (idx[it.en] = { type: 'word', item: it }))
  ;[SENTENCES, FAMILY_SENT, FOOD_SENT, SCHOOL_SENT, DAY_SENT, Q_SENT].flat().forEach((it) => (idx[it.words.join(' ')] = { type: 'sentence', item: it }))
  ;[FAMILY_GAPS, FOOD_GAPS, SCHOOL_GAPS, DAY_GAPS, Q_GAPS].flat().forEach((it) => (idx[gapFull(it)] = { type: 'gap', item: it }))
  return idx
})()
export const ALL_WORDS = Object.values(INDEX).filter((x) => x.type === 'word').map((x) => x.item)

// Every text the game can speak (used by the audio generator)
export const ALL_SPEECH = Object.keys(INDEX)

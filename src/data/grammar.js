// "Montar frases": a grammar ladder, from simple present to questions in the past.
// build: put the words in order (drag or tap). choose: pick the right verb form (GapPick shape).
// The child climbs the ladder by total stars (see grammarStepFor).

// The final . or ? is not a tile: it is shown at the end of the line.
const B = (sentence, pt, emoji) => {
  const end = /[.?!]$/.exec(sentence)?.[0] ?? ''
  return { words: sentence.slice(0, sentence.length - end.length).split(' '), end, pt, emoji }
}
const C = (text, answer, options, pt, emoji) => ({ text, answer, options, pt, emoji })

export const GRAMMAR_STEPS = [
  {
    id: 'g1',
    title: 'Presente: I / he / she',
    icon: '🙂',
    build: [
      B('I like apples.', 'Eu gosto de maçãs.', '🍎'),
      B('She plays the piano.', 'Ela toca piano.', '🎹'),
      B('He eats breakfast at seven.', 'Ele toma café da manhã às sete.', '🍳'),
      B('We walk to school.', 'Nós vamos a pé para a escola.', '🚶'),
      B('My dog runs fast.', 'Meu cachorro corre rápido.', '🐕'),
      B('They watch TV at night.', 'Eles assistem TV à noite.', '📺'),
    ],
    choose: [
      C('She ___ to school every day.', 'goes', ['go', 'goes', 'going'], 'Ela vai para a escola todo dia.', '🏫'),
      C('I ___ soccer on Saturdays.', 'play', ['play', 'plays', 'playing'], 'Eu jogo futebol aos sábados.', '⚽'),
      C('My cat ___ milk.', 'drinks', ['drink', 'drinks', 'drinking'], 'Meu gato bebe leite.', '🐱'),
      C('He ___ his teeth at night.', 'brushes', ['brush', 'brushes', 'brushing'], 'Ele escova os dentes à noite.', '🪥'),
    ],
  },
  {
    id: 'g2',
    title: 'can / can’t',
    icon: '💪',
    build: [
      B('I can swim.', 'Eu sei nadar.', '🏊'),
      B('Birds can fly.', 'Pássaros podem voar.', '🐦'),
      B('Fish can’t walk.', 'Peixes não podem andar.', '🐟'),
      B('Can you ride a bike?', 'Você sabe andar de bicicleta?', '🚲'),
      B('She can’t sing very well.', 'Ela não canta muito bem.', '🎤'),
      B('We can play outside today.', 'Nós podemos brincar lá fora hoje.', '🌳'),
    ],
    choose: [
      C('A cat ___ climb trees.', 'can', ['can', 'can’t', 'cans'], 'Um gato consegue subir em árvores.', '🐈'),
      C('A snake ___ run. It has no legs!', 'can’t', ['can', 'can’t', 'cans'], 'Uma cobra não consegue correr. Ela não tem pernas!', '🐍'),
      C('___ you help me, please?', 'Can', ['Can', 'Do', 'Is'], 'Você pode me ajudar, por favor?', '🙏'),
      C('He can ___ very fast.', 'run', ['run', 'runs', 'running'], 'Ele consegue correr muito rápido.', '🏃'),
    ],
  },
  {
    id: 'g3',
    title: 'there is / there are',
    icon: '📦',
    build: [
      B('There is a cat on the bed.', 'Tem um gato na cama.', '🛏️'),
      B('There are three books on the table.', 'Tem três livros na mesa.', '📚'),
      B('There is a park near my house.', 'Tem um parque perto da minha casa.', '🌳'),
      B('There are many fish in the sea.', 'Tem muitos peixes no mar.', '🐠'),
      B('Is there a dog in the garden?', 'Tem um cachorro no jardim?', '🐶'),
      B('There aren’t any cookies left.', 'Não sobrou nenhum biscoito.', '🍪'),
    ],
    choose: [
      C('There ___ two apples in the bag.', 'are', ['is', 'are', 'am'], 'Tem duas maçãs na sacola.', '🍎'),
      C('There ___ a bird in the tree.', 'is', ['is', 'are', 'am'], 'Tem um pássaro na árvore.', '🐦'),
      C('There ___ five students in the room.', 'are', ['is', 'are', 'be'], 'Tem cinco alunos na sala.', '🧑‍🎓'),
      C('___ there a bathroom here?', 'Is', ['Is', 'Are', 'Do'], 'Tem um banheiro aqui?', '🚻'),
    ],
  },
  {
    id: 'g4',
    title: 'Agora: I am playing',
    icon: '⏳',
    build: [
      B('I am reading a book.', 'Eu estou lendo um livro.', '📖'),
      B('She is dancing in the kitchen.', 'Ela está dançando na cozinha.', '💃'),
      B('They are playing video games.', 'Eles estão jogando videogame.', '🎮'),
      B('The baby is sleeping now.', 'O bebê está dormindo agora.', '👶'),
      B('We are eating pizza.', 'Nós estamos comendo pizza.', '🍕'),
      B('Are you listening to me?', 'Você está me ouvindo?', '👂'),
    ],
    choose: [
      C('He is ___ a cake.', 'making', ['make', 'makes', 'making'], 'Ele está fazendo um bolo.', '🎂'),
      C('They ___ swimming in the pool.', 'are', ['is', 'are', 'am'], 'Eles estão nadando na piscina.', '🏊'),
      C('I ___ drawing a picture.', 'am', ['am', 'is', 'are'], 'Eu estou desenhando.', '🎨'),
      C('Look! It is ___.', 'raining', ['rain', 'rains', 'raining'], 'Olha! Está chovendo.', '🌧️'),
    ],
  },
  {
    id: 'g5',
    title: 'Passado: played / went',
    icon: '⏪',
    build: [
      B('I played soccer yesterday.', 'Eu joguei futebol ontem.', '⚽'),
      B('We went to the beach last summer.', 'Nós fomos à praia no verão passado.', '🏖️'),
      B('She ate a big sandwich.', 'Ela comeu um sanduíche grande.', '🥪'),
      B('He watched a movie last night.', 'Ele assistiu a um filme ontem à noite.', '🎬'),
      B('They saw a lion at the zoo.', 'Eles viram um leão no zoológico.', '🦁'),
      B('My mom made a cake.', 'Minha mãe fez um bolo.', '🎂'),
    ],
    choose: [
      C('Yesterday I ___ my grandma.', 'visited', ['visit', 'visited', 'visiting'], 'Ontem eu visitei minha avó.', '👵'),
      C('Last week we ___ to the zoo.', 'went', ['go', 'goed', 'went'], 'Semana passada nós fomos ao zoológico.', '🦒'),
      C('She ___ a funny dog at the park.', 'saw', ['see', 'saw', 'seed'], 'Ela viu um cachorro engraçado no parque.', '🐕'),
      C('He ___ his homework after dinner.', 'did', ['do', 'did', 'done'], 'Ele fez a lição depois do jantar.', '📝'),
    ],
  },
  {
    id: 'g6',
    title: 'Perguntas: Do / Does / Did',
    icon: '❓',
    build: [
      B('Do you like ice cream?', 'Você gosta de sorvete?', '🍦'),
      B('Does she have a brother?', 'Ela tem um irmão?', '👦'),
      B('Did you see the rainbow?', 'Você viu o arco-íris?', '🌈'),
      B('Where do you live?', 'Onde você mora?', '🏠'),
      B('What did you eat for lunch?', 'O que você comeu no almoço?', '🍽️'),
      B('Does your dad play guitar?', 'Seu pai toca violão?', '🎸'),
    ],
    choose: [
      C('___ you like chocolate?', 'Do', ['Do', 'Does', 'Did'], 'Você gosta de chocolate?', '🍫'),
      C('___ he play basketball?', 'Does', ['Do', 'Does', 'Is'], 'Ele joga basquete?', '🏀'),
      C('___ you go to school yesterday?', 'Did', ['Do', 'Does', 'Did'], 'Você foi à escola ontem?', '🏫'),
      C('Does she ___ cats?', 'like', ['like', 'likes', 'liked'], 'Ela gosta de gatos?', '🐱'),
    ],
  },
]

// Which steps a child can play, by total stars: one more step every 12 stars.
export function grammarStepFor(totalStars = 0) {
  return Math.min(GRAMMAR_STEPS.length, 1 + Math.floor(totalStars / 12))
}

// A round of n challenges: mostly from the two highest open steps, alternating build and choose.
export function grammarRound(totalStars, n = 8, pickFn = (arr) => arr[Math.floor(Math.random() * arr.length)]) {
  const top = grammarStepFor(totalStars)
  const steps = GRAMMAR_STEPS.slice(0, top)
  const focus = steps.slice(-2)
  const used = new Set()
  const out = []
  for (let i = 0; out.length < n && i < n * 6; i++) {
    const step = i % 4 === 3 ? pickFn(steps) : pickFn(focus)
    const choose = out.length % 3 === 2
    const item = pickFn(choose ? step.choose : step.build)
    const key = choose ? item.text : item.words.join(' ')
    if (used.has(key)) continue
    used.add(key)
    out.push(choose ? { kind: 'gap', item: { ...item, step: step.id } } : { kind: 'build', item: { ...item, step: step.id, stepTitle: step.title } })
  }
  return out
}

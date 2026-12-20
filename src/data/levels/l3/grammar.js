// Level 3 "Montar frases" ladder: from the present continuous to comparatives and polite requests.
import { B, C } from '../kit.js'

export const GRAMMAR = [
  {
    id: 'l3g1',
    title: 'Am / Is / Are + -ing',
    icon: '⏳',
    build: [
      B('I am reading a book now.', 'Eu estou lendo um livro agora.', '📖'),
      B('My mom is talking on the phone.', 'A minha mãe está falando ao telefone.', '📞'),
      B('We are waiting for the bus.', 'Nós estamos esperando o ônibus.', '🚍'),
      B('Is your brother sleeping now?', 'O seu irmão está dormindo agora?', '😴'),
      B("They aren't playing in the park.", 'Eles não estão brincando no parque.', '🌳'),
      B('What are you doing right now?', 'O que você está fazendo agora?', '❓'),
    ],
    choose: [
      C('She ___ dancing in the living room.', 'is', ['is', 'are', 'am'], 'Ela está dançando na sala.', '💃'),
      C('The kids are ___ in the pool.', 'swimming', ['swimming', 'swiming', 'swim'], 'As crianças estão nadando na piscina.', '🏊'),
      C("Dad ___ cooking now. He is sleeping.", "isn't", ["isn't", "aren't", "doesn't"], 'O papai não está cozinhando agora. Ele está dormindo.', '👨😴'),
      C('___ they running to the gate?', 'Are', ['Are', 'Is', 'Do'], 'Eles estão correndo para o portão?', '🏃'),
    ],
  },
  {
    id: 'l3g2',
    title: 'Agora x Todo dia',
    icon: '🔄',
    build: [
      B('I play soccer every Saturday.', 'Eu jogo futebol todo sábado.', '⚽'),
      B('Today I am playing basketball.', 'Hoje eu estou jogando basquete.', '🏀'),
      B('She usually walks to school.', 'Ela geralmente vai a pé para a escola.', '🚶‍♀️'),
      B('She is taking a taxi today.', 'Hoje ela está pegando um táxi.', '🚕'),
      B('My dad reads the newspaper every morning.', 'O meu pai lê o jornal toda manhã.', '📰'),
      B('Right now he is reading a comic.', 'Agora ele está lendo um gibi.', '💥'),
    ],
    choose: [
      C('We ___ to the beach every summer.', 'go', ['go', 'going', 'goes'], 'Nós vamos à praia todo verão.', '🏖️'),
      C('Listen! The baby ___.', 'is singing', ['sings', 'is singing', 'sing'], 'Escuta! O bebê está cantando.', '👶🎶'),
      C('Lily ___ her teeth three times a day.', 'brushes', ['brushes', 'is brushing', 'brush'], 'A Lily escova os dentes três vezes por dia.', '🪥'),
      C('Where are you? I ___ in my room.', 'am studying', ['study', 'am studying', 'studies'], 'Onde você está? Estou estudando no meu quarto.', '📚'),
    ],
  },
  {
    id: 'l3g3',
    title: 'Want to · Love + -ing',
    icon: '💭',
    build: [
      B('I want to visit my grandma.', 'Eu quero visitar a minha avó.', '👵'),
      B('Does she want to play outside?', 'Ela quer brincar lá fora?', '🌳'),
      B('We need to buy some bread.', 'Nós precisamos comprar pão.', '🍞'),
      B('My brother loves playing video games.', 'O meu irmão adora jogar videogame.', '🎮'),
      B('Lily hates getting up early.', 'A Lily odeia acordar cedo.', '⏰'),
      B('Do you enjoy reading comics?', 'Você gosta de ler gibis?', '💥'),
    ],
    choose: [
      C('I want ___ a new bike.', 'to buy', ['to buy', 'buy', 'buying'], 'Eu quero comprar uma bicicleta nova.', '🚲'),
      C('She loves ___ in the rain.', 'dancing', ['dancing', 'dance', 'to dancing'], 'Ela adora dançar na chuva.', '💃'),
      C('Ben ___ to go to the movies.', 'wants', ['wants', 'want', 'wanting'], 'O Ben quer ir ao cinema.', '🎬'),
      C('We enjoy ___ to music in the car.', 'listening', ['listening', 'listen', 'to listen'], 'Nós gostamos de ouvir música no carro.', '🎧'),
    ],
  },
  {
    id: 'l3g4',
    title: 'Some / Any · How much / How many',
    icon: '🛒',
    build: [
      B('There are some apples on the table.', 'Tem umas maçãs na mesa.', '🍎'),
      B("We don't have any milk.", 'Nós não temos leite.', '🥛'),
      B('Do you have any brothers or sisters?', 'Você tem irmãos ou irmãs?', '👨‍👩‍👧‍👦'),
      B('How much is this cap?', 'Quanto custa este boné?', '🧢'),
      B('How many people are in your family?', 'Quantas pessoas tem na sua família?', '👪'),
      B('I need some coins for the bus.', 'Eu preciso de umas moedas para o ônibus.', '🪙'),
    ],
    choose: [
      C('Is there ___ juice in the fridge?', 'any', ['any', 'some', 'a'], 'Tem suco na geladeira?', '🧃'),
      C('Can I have ___ water, please?', 'some', ['some', 'any', 'a'], 'Posso tomar um pouco de água, por favor?', '💧'),
      C('How ___ money do you have?', 'much', ['much', 'many', 'old'], 'Quanto dinheiro você tem?', '💵'),
      C('How ___ tickets do we need?', 'many', ['many', 'much', 'old'], 'De quantas passagens nós precisamos?', '🎫'),
    ],
  },
  {
    id: 'l3g5',
    title: 'Bigger than · More ... than',
    icon: '📏',
    build: [
      B('A whale is bigger than a shark.', 'Uma baleia é maior que um tubarão.', '🐋'),
      B('My sister is older than me.', 'A minha irmã é mais velha que eu.', '👧'),
      B('The train is faster than the bus.', 'O trem é mais rápido que o ônibus.', '🚆'),
      B('This book is more interesting than that one.', 'Este livro é mais interessante que aquele.', '📚'),
      B('Pizza is better than salad!', 'Pizza é melhor que salada!', '🍕'),
      B('Today is hotter than yesterday.', 'Hoje está mais quente que ontem.', '🌞'),
    ],
    choose: [
      C('A cat is ___ than a horse.', 'smaller', ['smaller', 'more small', 'small'], 'Um gato é menor que um cavalo.', '🐱🐴'),
      C('This bag is ___ expensive than that one.', 'more', ['more', 'most', 'very'], 'Esta bolsa é mais cara que aquela.', '👜'),
      C('My drawing is ___ than your drawing.', 'better', ['better', 'gooder', 'more good'], 'O meu desenho é melhor que o seu.', '🎨'),
      C('The rain today is ___ than yesterday.', 'worse', ['worse', 'badder', 'more bad'], 'A chuva hoje está pior que ontem.', '🌧️'),
    ],
  },
  {
    id: 'l3g6',
    title: "Can I have...? I'd like...",
    icon: '🙏',
    build: [
      B('Can I have a glass of water?', 'Posso tomar um copo de água?', '💧'),
      B("I'd like a cheese sandwich, please.", 'Eu gostaria de um sanduíche de queijo, por favor.', '🥪'),
      B('Could you open the window, please?', 'Você poderia abrir a janela, por favor?', '🪟'),
      B('Would you like some cake?', 'Você quer um pedaço de bolo?', '🍰'),
      B('Can you help me with my bag?', 'Você pode me ajudar com a minha bolsa?', '👜'),
      B('Could I borrow your pencil, please?', 'Eu poderia pegar o seu lápis emprestado, por favor?', '✏️'),
    ],
    choose: [
      C("I'd ___ a cup of hot chocolate.", 'like', ['like', 'want', 'liking'], 'Eu gostaria de uma xícara de chocolate quente.', '☕'),
      C('___ you like some juice? Yes, please.', 'Would', ['Would', 'Do', 'Are'], 'Você quer suco? Sim, por favor.', '🧃'),
      C('___ I have the menu, please?', 'Can', ['Can', 'Do', 'Am'], 'Pode me trazer o cardápio, por favor?', '📋'),
      C('Could you ___ me the salt, please?', 'pass', ['pass', 'passing', 'to pass'], 'Você poderia me passar o sal, por favor?', '🧂'),
    ],
  },
]

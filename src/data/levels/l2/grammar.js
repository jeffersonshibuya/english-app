// Level 2 "Montar frases" ladder: from the full present simple to time and possessives.
import { B, C } from '../kit.js'

export const GRAMMAR = [
  {
    id: 'l2g1',
    title: "He / She + s · don't / doesn't",
    icon: '🙂',
    build: [
      B('My brother plays tennis on Mondays.', 'Meu irmão joga tênis às segundas.', '🎾'),
      B('She watches cartoons after school.', 'Ela assiste desenhos depois da escola.', '📺'),
      B("I don't like cold soup.", 'Eu não gosto de sopa fria.', '🍲'),
      B("He doesn't play the piano.", 'Ele não toca piano.', '🎹'),
      B('Our teacher teaches English and math.', 'Nossa professora ensina inglês e matemática.', '🧑‍🏫'),
      B("They don't live near the beach.", 'Eles não moram perto da praia.', '🏖️'),
    ],
    choose: [
      C('My dad ___ to work by car.', 'goes', ['go', 'goes', 'going'], 'Meu pai vai para o trabalho de carro.', '🚗'),
      C('She ___ have a pet.', "doesn't", ["don't", "doesn't", "isn't"], 'Ela não tem bicho de estimação.', '🚫🐶'),
      C('We ___ watch TV at lunch.', "don't", ["don't", "doesn't", "aren't"], 'Nós não assistimos TV no almoço.', '📺🚫'),
      C('Lily ___ English every day.', 'studies', ['study', 'studys', 'studies'], 'A Lily estuda inglês todo dia.', '📚'),
    ],
  },
  {
    id: 'l2g2',
    title: 'Do / Does? Yes, I do.',
    icon: '❓',
    build: [
      B('Do you like chocolate ice cream?', 'Você gosta de sorvete de chocolate?', '🍦'),
      B('Does your sister play soccer?', 'A sua irmã joga futebol?', '⚽'),
      B('Yes, she does.', 'Sim, ela joga.', '👍'),
      B('Do they live on a farm?', 'Eles moram numa fazenda?', '🚜'),
      B("No, they don't.", 'Não, não moram.', '👎'),
      B('Does the bus stop here?', 'O ônibus para aqui?', '🚌'),
    ],
    choose: [
      C('___ your dad cook dinner?', 'Does', ['Do', 'Does', 'Is'], 'O seu pai faz o jantar?', '👨🍳'),
      C('Does he ___ a bike?', 'have', ['have', 'has', 'having'], 'Ele tem uma bicicleta?', '🚲'),
      C('Do you like pasta? Yes, I ___.', 'do', ['do', 'does', 'like'], 'Você gosta de macarrão? Sim, gosto.', '🍝'),
      C('Does Ben swim? No, he ___.', "doesn't", ["don't", "doesn't", "isn't"], 'O Ben nada? Não, ele não nada.', '🏊'),
    ],
  },
  {
    id: 'l2g3',
    title: 'What, Where, When, Who',
    icon: '🔎',
    build: [
      B('What do you eat for breakfast?', 'O que você come no café da manhã?', '🥐'),
      B('Where does your grandma live?', 'Onde a sua avó mora?', '👵'),
      B('When do you play video games?', 'Quando você joga videogame?', '🎮'),
      B('Who is your best friend?', 'Quem é o seu melhor amigo?', '🧑‍🤝‍🧑'),
      B('How many cousins do you have?', 'Quantos primos você tem?', '👨‍👩‍👧‍👦'),
      B('What time does school start?', 'Que horas a escola começa?', '🏫'),
    ],
    choose: [
      C('___ do you live? In São Paulo.', 'Where', ['Where', 'When', 'Who'], 'Onde você mora? Em São Paulo.', '🏙️'),
      C('___ is your teacher? Mrs. Silva.', 'Who', ['Who', 'What', 'Where'], 'Quem é a sua professora? A Sra. Silva.', '🧑‍🏫'),
      C('What ___ your brother like?', 'does', ['do', 'does', 'is'], 'Do que o seu irmão gosta?', '👦'),
      C('How ___ pets do you have?', 'many', ['many', 'much', 'old'], 'Quantos bichos de estimação você tem?', '🐶🐱'),
    ],
  },
  {
    id: 'l2g4',
    title: 'Always, Usually, Sometimes, Never',
    icon: '🔁',
    build: [
      B('I always brush my teeth at night.', 'Eu sempre escovo os dentes à noite.', '🪥'),
      B('She usually walks to school.', 'Ela geralmente vai a pé para a escola.', '🚶‍♀️'),
      B('We sometimes eat pizza on Fridays.', 'Nós às vezes comemos pizza às sextas.', '🍕'),
      B('My dog never sleeps on the sofa.', 'Meu cachorro nunca dorme no sofá.', '🐶'),
      B('He is always happy in the morning.', 'Ele está sempre feliz de manhã.', '😀'),
      B('How often do you go swimming?', 'Com que frequência você vai nadar?', '🏊'),
    ],
    choose: [
      C('I ___ eat vegetables. I love them!', 'always', ['always', 'never', 'sometimes'], 'Eu sempre como verduras. Eu amo!', '🥦'),
      C('Ben is ___ late for school.', 'never', ['never', 'no', 'not'], 'O Ben nunca chega atrasado na escola.', '⏰'),
      C('They ___ play outside after lunch.', 'usually', ['usually', 'usual', 'use'], 'Eles geralmente brincam lá fora depois do almoço.', '🌳'),
      C('She ___ reads comics, but not every day.', 'sometimes', ['sometimes', 'always', 'every'], 'Ela às vezes lê gibis, mas não todo dia.', '💥'),
    ],
  },
  {
    id: 'l2g5',
    title: 'In, On, Under, Next to',
    icon: '📍',
    build: [
      B('The ball is under the bed.', 'A bola está embaixo da cama.', '⚽'),
      B('My shoes are next to the door.', 'Meus sapatos estão ao lado da porta.', '👟'),
      B('The cat sleeps on the sofa.', 'O gato dorme no sofá.', '🐱'),
      B('The library is behind the school.', 'A biblioteca fica atrás da escola.', '📚'),
      B('I sit between Ben and Lily.', 'Eu sento entre o Ben e a Lily.', '🪑'),
      B('Your books are in your backpack.', 'Seus livros estão na sua mochila.', '🎒'),
    ],
    choose: [
      C('The pictures are ___ the wall.', 'on', ['on', 'in', 'under'], 'Os quadros estão na parede.', '🖼️'),
      C('The dog hides ___ the tree.', 'behind', ['behind', 'between', 'on'], 'O cachorro se esconde atrás da árvore.', '🐶🌳'),
      C('The lamp is next ___ the bed.', 'to', ['to', 'of', 'at'], 'A lâmpada está ao lado da cama.', '💡🛏️'),
      C('The milk is ___ the fridge.', 'in', ['in', 'on', 'under'], 'O leite está na geladeira.', '🥛'),
    ],
  },
  {
    id: 'l2g6',
    title: "Horas e de quem é ('s, his, her)",
    icon: '🕒',
    build: [
      B("I wake up at seven o'clock.", 'Eu acordo às sete horas.', '⏰'),
      B('School starts at half past seven.', 'A escola começa às sete e meia.', '🏫'),
      B('What time do you have lunch?', 'Que horas você almoça?', '🍱'),
      B("This is my mom's car.", 'Este é o carro da minha mãe.', '🚗'),
      B('Lily loves her little brother.', 'A Lily ama o irmãozinho dela.', '👧👶'),
      B('The kids play with their dog.', 'As crianças brincam com o cachorro delas.', '🐶'),
    ],
    choose: [
      C('We have dinner ___ seven.', 'at', ['at', 'in', 'on'], 'Nós jantamos às sete.', '🍛'),
      C('It is half ___ eight.', 'past', ['past', 'and', 'to'], 'São oito e meia.', '🕣'),
      C("This is ___ bike. It's Ben's.", 'his', ['his', 'her', 'he'], 'Esta é a bicicleta dele. É do Ben.', '🚲'),
      C('That is ___ backpack.', "Lily's", ["Lily's", 'Lilys', 'Lily'], 'Aquela é a mochila da Lily.', '🎒'),
    ],
  },
]

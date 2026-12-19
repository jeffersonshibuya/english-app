// Short illustrated stories, read aloud, followed by listening questions.
// Each story uses the words of its world. Panels: emoji scene + English line + Portuguese help.
const P = (emoji, en, pt) => ({ emoji, en, pt })
const Q = (q, pt, answer, options) => ({ q, pt, answer, options })
const O = (en, emoji) => ({ en, emoji })

export const STORIES = [
  {
    id: 's1', world: 'w1', emoji: '🐸', title: 'The Little Frog', pt: 'O Sapinho',
    panels: [
      P('🐸🌳', 'This is Tom. Tom is a little frog.', 'Este é o Tom. O Tom é um sapinho.'),
      P('🐸💦', 'Tom can jump and swim.', 'O Tom sabe pular e nadar.'),
      P('🐸🦆', 'Tom sees a duck. The duck can fly!', 'O Tom vê um pato. O pato sabe voar!'),
      P('🐸😴', 'Tom is tired. Tom sleeps.', 'O Tom está cansado. O Tom dorme.'),
    ],
    questions: [
      Q('Who is Tom?', 'Quem é o Tom?', 'a frog', [O('a frog', '🐸'), O('a cat', '🐱'), O('a dog', '🐶')]),
      Q('What can the duck do?', 'O que o pato sabe fazer?', 'fly', [O('fly', '🕊️'), O('read', '📖'), O('sing', '🎤')]),
      Q('What does Tom do at the end?', 'O que o Tom faz no final?', 'sleep', [O('eat', '🍽️'), O('sleep', '😴'), O('run', '🏃')]),
    ],
  },
  {
    id: 's2', world: 'w2', emoji: '👵', title: "Grandma's Visit", pt: 'A Visita da Vovó',
    panels: [
      P('🏠👧', 'Ana is at home with her brother.', 'A Ana está em casa com o irmão dela.'),
      P('🚪👵', 'Knock, knock! It is Grandma!', 'Toc, toc! É a vovó!'),
      P('👵🍰', 'Grandma has a big cake.', 'A vovó tem um bolo grande.'),
      P('👨‍👩‍👧‍👦❤️', 'The family eats the cake on the sofa.', 'A família come o bolo no sofá.'),
    ],
    questions: [
      Q('Who is at the door?', 'Quem está na porta?', 'Grandma', [O('Grandpa', '👴'), O('Grandma', '👵'), O('the baby', '👶')]),
      Q('What does Grandma have?', 'O que a vovó tem?', 'a cake', [O('a cake', '🍰'), O('a dog', '🐶'), O('a lamp', '💡')]),
      Q('Where does the family eat?', 'Onde a família come?', 'on the sofa', [O('on the bed', '🛏️'), O('on the sofa', '🛋️'), O('in the bathtub', '🛁')]),
    ],
  },
  {
    id: 's3', world: 'w3', emoji: '🧺', title: 'The Picnic', pt: 'O Piquenique',
    panels: [
      P('🧺☀️', 'Leo and Mia go to a picnic.', 'O Leo e a Mia vão a um piquenique.'),
      P('👦🍌', 'Leo likes bananas. Bananas are yellow.', 'O Leo gosta de bananas. Bananas são amarelas.'),
      P('👧🍎', 'Mia likes red apples.', 'A Mia gosta de maçãs vermelhas.'),
      P('🐶🧀', 'Oh no! The dog eats the cheese!', 'Ah, não! O cachorro come o queijo!'),
    ],
    questions: [
      Q('What does Leo like?', 'Do que o Leo gosta?', 'bananas', [O('bananas', '🍌'), O('pizza', '🍕'), O('milk', '🥛')]),
      Q('What color are Mia\'s apples?', 'De que cor são as maçãs da Mia?', 'red', [O('blue', '🔵'), O('red', '🔴'), O('green', '🟢')]),
      Q('Who eats the cheese?', 'Quem come o queijo?', 'the dog', [O('the dog', '🐶'), O('Leo', '👦'), O('the cat', '🐱')]),
    ],
  },
  {
    id: 's4', world: 'w4', emoji: '🎒', title: 'The Lost Backpack', pt: 'A Mochila Perdida',
    panels: [
      P('🏫👦', 'It is Monday. Sam goes to school.', 'É segunda-feira. O Sam vai para a escola.'),
      P('👦❓', 'Where is my backpack?', 'Cadê minha mochila?'),
      P('🧑‍🏫🎒', 'The teacher has the backpack!', 'A professora está com a mochila!'),
      P('🎒✏️📕', 'In the backpack: two pencils and a book.', 'Na mochila: dois lápis e um livro.'),
    ],
    questions: [
      Q('Where does Sam go?', 'Para onde o Sam vai?', 'to school', [O('to school', '🏫'), O('to the park', '🏞️'), O('to bed', '🛌')]),
      Q('Who has the backpack?', 'Quem está com a mochila?', 'the teacher', [O('Sam', '👦'), O('the teacher', '🧑‍🏫'), O('a dog', '🐶')]),
      Q('How many pencils?', 'Quantos lápis?', 'two', [O('one', '1️⃣'), O('two', '2️⃣'), O('five', '5️⃣')]),
    ],
  },
  {
    id: 's5', world: 'w5', emoji: '⏰', title: "Lucy's Day", pt: 'O Dia da Lucy',
    panels: [
      P('⏰👧', 'Lucy wakes up at seven.', 'A Lucy acorda às sete.'),
      P('🪥🥣', 'She brushes her teeth and has breakfast.', 'Ela escova os dentes e toma café da manhã.'),
      P('🚌🏫', 'She goes to school by bus.', 'Ela vai para a escola de ônibus.'),
      P('⚽🌙', 'After school she plays. At nine, she goes to bed.', 'Depois da escola ela brinca. Às nove, ela vai dormir.'),
    ],
    questions: [
      Q('When does Lucy wake up?', 'Quando a Lucy acorda?', 'at seven', [O('at seven', '7️⃣'), O('at nine', '9️⃣'), O('at two', '2️⃣')]),
      Q('How does she go to school?', 'Como ela vai para a escola?', 'by bus', [O('by car', '🚗'), O('by bus', '🚌'), O('by bike', '🚲')]),
      Q('What does she do after school?', 'O que ela faz depois da escola?', 'she plays', [O('she plays', '⚽'), O('she cooks', '🍳'), O('she swims', '🏊')]),
    ],
  },
  {
    id: 's6', world: 'w6', emoji: '🐶', title: 'The New Friend', pt: 'O Novo Amigo',
    panels: [
      P('🧒😢', 'Max is sad. He is alone.', 'O Max está triste. Ele está sozinho.'),
      P('👧👋', 'A girl says: Hi! What is your name?', 'Uma menina diz: Oi! Qual é o seu nome?'),
      P('🧒🙂', 'My name is Max. Do you like dogs?', 'Meu nome é Max. Você gosta de cachorros?'),
      P('👧🐶😀', 'Yes, I do! Now Max is happy.', 'Sim, eu gosto! Agora o Max está feliz.'),
    ],
    questions: [
      Q('How is Max at the start?', 'Como o Max está no começo?', 'sad', [O('sad', '😢'), O('hungry', '🤤'), O('happy', '😀')]),
      Q('What does the girl ask?', 'O que a menina pergunta?', 'his name', [O('his name', '📛'), O('his age', '🎂'), O('the time', '⏰')]),
      Q('How is Max at the end?', 'Como o Max está no final?', 'happy', [O('sick', '🤒'), O('scared', '😱'), O('happy', '😀')]),
    ],
  },
  {
    id: 's7', world: 'w7', emoji: '☂️', title: 'Rain and Sun', pt: 'Chuva e Sol',
    panels: [
      P('🌧️👦', 'It is rainy today. Ben has an umbrella.', 'Está chovendo hoje. O Ben tem um guarda-chuva.'),
      P('🧥🧢', 'He is wearing a jacket and a cap.', 'Ele está usando uma jaqueta e um boné.'),
      P('☀️🌈', 'Now it is sunny. Look, a rainbow!', 'Agora está ensolarado. Olha, um arco-íris!'),
      P('🕶️😎', 'Ben puts on his sunglasses.', 'O Ben coloca os óculos de sol.'),
    ],
    questions: [
      Q('How is the weather at the start?', 'Como está o tempo no começo?', 'rainy', [O('rainy', '🌧️'), O('snowy', '🌨️'), O('windy', '🌬️')]),
      Q('What is Ben wearing?', 'O que o Ben está usando?', 'a jacket', [O('a dress', '👗'), O('a jacket', '🧥'), O('gloves', '🧤')]),
      Q('What does Ben see?', 'O que o Ben vê?', 'a rainbow', [O('a rainbow', '🌈'), O('a cat', '🐱'), O('a bus', '🚌')]),
    ],
  },
  {
    id: 's8', world: 'w8', emoji: '🏙️', title: 'A Day in Town', pt: 'Um Dia na Cidade',
    panels: [
      P('👩👧🚗', 'Mom and Zoe go to town by car.', 'A mãe e a Zoe vão à cidade de carro.'),
      P('🛒🍎', 'First, they go to the supermarket.', 'Primeiro, elas vão ao supermercado.'),
      P('🏞️🦓', 'The zoo is next to the park. Zoe sees a zebra!', 'O zoológico fica ao lado do parque. A Zoe vê uma zebra!'),
      P('🦶🤕', 'Zoe runs and hurts her foot. She can\'t walk!', 'A Zoe corre e machuca o pé. Ela não consegue andar!'),
    ],
    questions: [
      Q('How do they go to town?', 'Como elas vão à cidade?', 'by car', [O('by car', '🚗'), O('by bus', '🚌'), O('by bike', '🚲')]),
      Q('Where is the zoo?', 'Onde fica o zoológico?', 'next to the park', [O('next to the park', '🏞️'), O('at the beach', '🏖️'), O('in the hospital', '🏥')]),
      Q('What hurts?', 'O que dói?', 'her foot', [O('her head', '🙆'), O('her hand', '✋'), O('her foot', '🦶')]),
    ],
  },
]

export const storyText = (st) => st.panels.map((p) => p.en).join(' ')

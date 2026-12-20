// Level 2 · Aventureiro (A1): the 8 places of the journey.
// Grammar focus: full present simple (do/does, don't/doesn't, short answers), Wh- questions,
// adverbs of frequency, prepositions of place, telling the time and possessives.
// About 1 in 5 gaps/sentences reviews Level 1 (to be, can, there is/are, like).
import { place, sixLessons, w, s, g } from '../kit.js'

// Lessons of a place whose first pool is action verbs: lesson 1 plays the "verb" challenge,
// lesson 2 (nouns) keeps the normal word plan.
const VERB_PLAN = ['verb', 'listen', 'verb', 'tiles', 'verb', 'complete', 'fix', 'verb']
const lessons = ({ verbs = false, ...o }) => {
  const ls = sixLessons(o)
  if (verbs) ls[0].plan = VERB_PLAN
  return ls
}

// Level 1 verbs to review in the first place (same pictures as in Level 1).
const L1_VERBS = [
  w('play', 'brincar / jogar', '⚽', { anim: 'jump' }), w('run', 'correr', '🏃', { anim: 'run' }),
  w('jump', 'pular', '🦘', { anim: 'jump' }), w('swim', 'nadar', '🏊', { anim: 'swim' }),
  w('ride', 'andar de (bike)', '🚴', { anim: 'run' }),
]

/* ---------- 1. Park & sports: present simple, he/she + s, don't/doesn't ---------- */
const SPORTS = [
  w('kick', 'chutar', '🦶', { anim: 'run' }), w('throw', 'arremessar', '🤾', { anim: 'jump' }),
  w('catch', 'pegar (a bola)', '🧤', { anim: 'jump' }), w('skate', 'andar de skate', '🛹', { anim: 'run' }),
  w('score', 'marcar (gol, ponto)', '🥅', { anim: 'jump' }), w('win', 'ganhar', '🏆', { anim: 'dance' }),
  w('practice', 'treinar', '🏋️', { anim: 'bounce' }),
]
const PARK = [
  w('ball', 'bola', '🏀'), w('team', 'time (equipe)', '👥'), w('bike', 'bicicleta', '🚲'), w('helmet', 'capacete', '⛑️'),
  w('field', 'campo', '🏟️'), w('race', 'corrida', '🏁'), w('medal', 'medalha', '🥇'), w('kite', 'pipa', '🪁'),
]
const PARK_GAPS = [
  g('Ben ___ the ball very hard.', 'kicks', ['kick', 'kicks', 'kicking'], 'O Ben chuta a bola muito forte.', '👦⚽'),
  g('My friends ___ soccer after school.', 'play', ['play', 'plays', 'playing'], 'Meus amigos jogam futebol depois da escola.', '⚽👥'),
  g('Lily ___ her bike in the park.', 'rides', ['ride', 'rides', 'riding'], 'A Lily anda de bicicleta no parque.', '👧🚲'),
  g("I ___ like basketball very much.", "don't", ["don't", "doesn't", 'not'], 'Eu não gosto muito de basquete.', '🙅🏀'),
  g('He ___ skate on Sundays.', "doesn't", ["don't", "doesn't", "isn't"], 'Ele não anda de skate aos domingos.', '🛹🚫'),
  g('Our team ___ every Saturday morning.', 'practices', ['practice', 'practices', 'practicing'], 'Nosso time treina todo sábado de manhã.', '🏋️📅'),
  g('She ___ run very fast.', 'can', ['can', 'cans', 'is'], 'Ela consegue correr muito rápido.', '👧🏃‍♀️'),
  g('There ___ a big field in the park.', 'is', ['is', 'are', 'has'], 'Tem um campo grande no parque.', '🏟️🌳'),
]
const PARK_SENT = [
  s('He kicks the ball very hard', 'Ele chuta a bola muito forte', '⚽', 'run'),
  s('My sister rides her bike every day', 'Minha irmã anda de bicicleta todo dia', '🚲', 'run'),
  s("I don't play tennis on Mondays", 'Eu não jogo tênis às segundas', '🎾', 'wiggle'),
  s("Ben doesn't have a new bike", 'O Ben não tem uma bicicleta nova', '🚲', 'wiggle'),
  s('Our team practices on Saturday mornings', 'Nosso time treina aos sábados de manhã', '🏋️', 'jump'),
  s('The kids fly kites in the park', 'As crianças soltam pipa no parque', '🪁', 'run'),
  s('My dad watches the race on TV', 'Meu pai assiste à corrida na TV', '🏁', 'read'),
  s('We can win a medal today', 'Nós podemos ganhar uma medalha hoje', '🥇', 'dance'),
]
const WORLD_PARK = place({
  id: 'l2-park', place: 'Parque e esportes', placeEmoji: '⚽', title: 'Sports & Games', subtitle: 'Esportes e Jogos',
  theme: 'day', deco: ['🌳', '🏀', '🚲', '🌤️'],
  lessons: lessons({
    id: 'l2-park', words1: SPORTS, words2: PARK, gaps: PARK_GAPS, sentences: PARK_SENT, review: L1_VERBS, verbs: true,
    titles: { w1: 'Esportes', w2: 'No parque', gr: 'He / She + s' }, icons: { w1: '🥅', w2: '🚲' },
  }),
})

/* ---------- 2. Library: Wh- questions (what, where, who, when, how many) ---------- */
const BOOKS = [
  w('story', 'história', '📖'), w('comic', 'gibi (história em quadrinhos)', '💥'), w('dictionary', 'dicionário', '📘'),
  w('page', 'página', '📄'), w('letter', 'carta', '✉️'), w('map', 'mapa', '🗺️'), w('glasses', 'óculos', '👓'),
  w('newspaper', 'jornal', '📰'),
]
const LIBRARY = [
  w('quiet', 'silencioso', '🤫'), w('borrow', 'pegar emprestado', '🤲'), w('learn', 'aprender', '🧠'),
  w('listen', 'escutar', '🎧'), w('find', 'encontrar', '🔍'), w('funny', 'engraçado', '😂'),
  w('favorite', 'favorito', '⭐'), w('boring', 'chato', '😑'),
]
const LIBRARY_GAPS = [
  g('___ is your favorite book?', 'What', ['What', 'Where', 'Who'], 'Qual é o seu livro favorito?', '📚⭐'),
  g('___ is the library? It is next to the school.', 'Where', ['Where', 'What', 'When'], 'Onde fica a biblioteca? Fica ao lado da escola.', '📍🏫'),
  g('___ is that man? He is the librarian.', 'Who', ['Who', 'What', 'Where'], 'Quem é aquele homem? Ele é o bibliotecário.', '🧑‍💼'),
  g('___ do you go to the library? On Fridays.', 'When', ['When', 'Where', 'Who'], 'Quando você vai à biblioteca? Às sextas.', '📅'),
  g('How ___ books do you have?', 'many', ['many', 'much', 'old'], 'Quantos livros você tem?', '📚🔢'),
  g('What ___ she read at night?', 'does', ['do', 'does', 'is'], 'O que ela lê à noite?', '👧🌙'),
  g('Where ___ you find the maps?', 'do', ['do', 'does', 'are'], 'Onde você encontra os mapas?', '🗺️🔍'),
  g('The library ___ very quiet today.', 'is', ['is', 'are', 'has'], 'A biblioteca está muito silenciosa hoje.', '🤫'),
]
const LIBRARY_SENT = [
  s('What is your favorite story?', 'Qual é a sua história favorita?', '📖', 'read'),
  s('Where do you find the comics?', 'Onde você encontra os gibis?', '💥', 'walk'),
  s('Who reads the newspaper at home?', 'Quem lê o jornal em casa?', '📰', 'read'),
  s('When do you go to the library?', 'Quando você vai à biblioteca?', '📚', 'walk'),
  s('How many pages does it have?', 'Quantas páginas ele tem?', '📄', 'read'),
  s('I borrow two books every week', 'Eu pego dois livros emprestados toda semana', '🤲', 'read'),
  s('My grandpa reads with his glasses', 'Meu avô lê com os óculos dele', '👓', 'read'),
  s('This comic is very funny', 'Este gibi é muito engraçado', '😂', 'wiggle'),
]
const WORLD_LIBRARY = place({
  id: 'l2-library', place: 'Biblioteca', placeEmoji: '📚', title: 'Books & Stories', subtitle: 'Livros e Histórias',
  theme: 'school', deco: ['📚', '🦉', '✏️', '💡'],
  lessons: lessons({
    id: 'l2-library', words1: BOOKS, words2: LIBRARY, gaps: LIBRARY_GAPS, sentences: LIBRARY_SENT, review: PARK,
    titles: { w1: 'Livros', w2: 'Na biblioteca', gr: 'What, Where, Who' }, icons: { w1: '📖', w2: '🤫' },
  }),
})

/* ---------- 3. Restaurant: do/does questions and short answers ---------- */
const FOOD2 = [
  w('soup', 'sopa', '🍲'), w('salad', 'salada', '🥗'), w('chicken', 'frango', '🍗'), w('fries', 'batata frita', '🍟'),
  w('sandwich', 'sanduíche', '🥪'), w('pasta', 'macarrão', '🍝'), w('beans', 'feijão', '🫘'), w('pancakes', 'panquecas', '🥞'),
]
const MEALS = [
  w('breakfast', 'café da manhã', '🥐'), w('lunch', 'almoço', '🍱'), w('dinner', 'jantar', '🍛'), w('snack', 'lanche', '🍪'),
  w('menu', 'cardápio', '📋'), w('fork', 'garfo', '🍴'), w('spoon', 'colher', '🥄'), w('cup', 'xícara', '☕'),
]
const REST_GAPS = [
  g('___ you like chicken soup?', 'Do', ['Do', 'Does', 'Are'], 'Você gosta de sopa de frango?', '🍲❓'),
  g('___ your brother eat salad?', 'Does', ['Do', 'Does', 'Is'], 'O seu irmão come salada?', '🥗❓'),
  g('Do you want fries? Yes, I ___.', 'do', ['do', 'does', 'am'], 'Você quer batata frita? Sim, quero.', '🍟👍'),
  g('Does Lily like beans? No, she ___.', "doesn't", ["don't", "doesn't", "isn't"], 'A Lily gosta de feijão? Não, ela não gosta.', '🫘👎'),
  g('Does your dad ___ pasta on Sundays?', 'cook', ['cook', 'cooks', 'cooking'], 'O seu pai faz macarrão aos domingos?', '👨🍝'),
  g('We ___ lunch at noon.', 'have', ['have', 'has', 'are'], 'Nós almoçamos ao meio-dia.', '🍱🕛'),
  g('Do they eat pancakes for breakfast? Yes, they ___.', 'do', ['do', 'does', 'are'], 'Eles comem panqueca no café da manhã? Sim, comem.', '🥞'),
  g('I ___ hungry. Can I see the menu?', 'am', ['am', 'is', 'have'], 'Estou com fome. Posso ver o cardápio?', '🤤📋'),
]
const REST_SENT = [
  s('Do you like chicken and rice?', 'Você gosta de frango com arroz?', '🍗', 'eat'),
  s('Does she eat salad every day?', 'Ela come salada todo dia?', '🥗', 'eat'),
  s("He doesn't drink soda at dinner", 'Ele não bebe refrigerante no jantar', '🥤', 'drink'),
  s('We have pancakes for breakfast', 'Nós comemos panqueca no café da manhã', '🥞', 'eat'),
  s('Can I have a spoon, please?', 'Pode me dar uma colher, por favor?', '🥄', 'wiggle'),
  s('My mom has soup for lunch', 'Minha mãe toma sopa no almoço', '🍲', 'eat'),
  s("I don't eat fries every day", 'Eu não como batata frita todo dia', '🍟', 'wiggle'),
  s('What do you want for dinner?', 'O que você quer no jantar?', '🍛', 'eat'),
]
const WORLD_RESTAURANT = place({
  id: 'l2-restaurant', place: 'Restaurante', placeEmoji: '🍽️', title: 'Food & Meals', subtitle: 'Comidas e Refeições',
  theme: 'food', deco: ['🍝', '🥤', '🧁', '🌮'],
  lessons: lessons({
    id: 'l2-restaurant', words1: FOOD2, words2: MEALS, gaps: REST_GAPS, sentences: REST_SENT, review: LIBRARY,
    titles: { w1: 'Pratos', w2: 'Refeições', gr: 'Do / Does?' }, icons: { w1: '🍲', w2: '🍴' },
  }),
})

/* ---------- 4. Hospital: adverbs of frequency, don't/doesn't ---------- */
const BODY2 = [
  w('tongue', 'língua', '👅'), w('finger', 'dedo', '☝️'), w('bone', 'osso', '🦴'), w('heart', 'coração', '❤️'),
  w('brain', 'cérebro', '🧠'), w('hair', 'cabelo', '💇'), w('face', 'rosto', '🙂'), w('thumb', 'polegar', '👍'),
]
const HEALTH = [
  w('medicine', 'remédio', '💊'), w('fever', 'febre', '🌡️'), w('bandage', 'curativo', '🩹'), w('headache', 'dor de cabeça', '🤕'),
  w('nurse', 'enfermeiro(a)', '👩‍⚕️'), w('healthy', 'saudável', '🥦'), w('cough', 'tosse', '😷'), w('sneeze', 'espirro', '🤧'),
]
const HOSP_GAPS = [
  g('I ___ wash my hands before lunch.', 'always', ['always', 'never', 'sometimes'], 'Eu sempre lavo as mãos antes do almoço.', '🧼✅'),
  g("He ___ eats candy. He doesn't like it.", 'never', ['always', 'never', 'usually'], 'Ele nunca come doce. Ele não gosta.', '🍬🚫'),
  g('She is ___ healthy and happy.', 'usually', ['usually', 'usual', 'use'], 'Ela geralmente é saudável e feliz.', '👧🥦'),
  g('My brother ___ have a fever today.', "doesn't", ["don't", "doesn't", "isn't"], 'Meu irmão não está com febre hoje.', '🌡️👍'),
  g('How ___ do you see the doctor? Once a year.', 'often', ['often', 'many', 'much'], 'Com que frequência você vai ao médico? Uma vez por ano.', '🩺📅'),
  g('The nurse ___ the medicine at eight.', 'gives', ['give', 'gives', 'giving'], 'A enfermeira dá o remédio às oito.', '👩‍⚕️💊'),
  g('I ___ feel well. I have a headache.', "don't", ["don't", "doesn't", 'am not'], 'Eu não estou me sentindo bem. Estou com dor de cabeça.', '🤕'),
  g('Ben ___ cold. He needs a jacket.', 'is', ['is', 'has', 'are'], 'O Ben está com frio. Ele precisa de um casaco.', '🥶🧥'),
]
const HOSP_SENT = [
  s('I always wash my hands', 'Eu sempre lavo as mãos', '🧼', 'wiggle'),
  s('She sometimes has a headache', 'Ela às vezes tem dor de cabeça', '🤕', 'sleep'),
  s('He never eats candy at night', 'Ele nunca come doce à noite', '🍬', 'wiggle'),
  s("I don't have a fever today", 'Eu não estou com febre hoje', '🌡️', 'jump'),
  s('The nurse is very nice', 'A enfermeira é muito legal', '👩‍⚕️', 'dance'),
  s('We usually eat fruit and vegetables', 'Nós geralmente comemos frutas e verduras', '🥦', 'eat'),
  s('Does your finger hurt a lot?', 'O seu dedo dói muito?', '☝️', 'wiggle'),
  s('Healthy kids sleep nine hours', 'Crianças saudáveis dormem nove horas', '😴', 'sleep'),
]
const WORLD_HOSPITAL = place({
  id: 'l2-hospital', place: 'Hospital', placeEmoji: '🏥', title: 'Health & Body', subtitle: 'Saúde e Corpo',
  theme: 'town', deco: ['🩺', '💊', '🍎', '❤️'],
  lessons: lessons({
    id: 'l2-hospital', words1: BODY2, words2: HEALTH, gaps: HOSP_GAPS, sentences: HOSP_SENT, review: MEALS,
    titles: { w1: 'Corpo', w2: 'Saúde', gr: 'Always / Never' }, icons: { w1: '🧠', w2: '🩹' },
  }),
})

/* ---------- 5. Farm: prepositions of place ---------- */
const FARM_ANIMALS = [
  w('pig', 'porco', '🐷'), w('sheep', 'ovelha', '🐑'), w('goat', 'cabra', '🐐'), w('hen', 'galinha', '🐔'),
  w('chick', 'pintinho', '🐤'), w('turkey', 'peru', '🦃'), w('bee', 'abelha', '🐝'), w('owl', 'coruja', '🦉'),
]
const FARM = [
  w('tractor', 'trator', '🚜'), w('farmer', 'fazendeiro(a)', '🧑‍🌾'), w('barn', 'celeiro', '🛖'), w('corn', 'milho', '🌽'),
  w('wheat', 'trigo', '🌾'), w('pumpkin', 'abóbora', '🎃'), w('seed', 'semente', '🌱'), w('potato', 'batata', '🥔'),
]
const FARM_GAPS = [
  g('The cat sleeps ___ the tractor.', 'under', ['under', 'on', 'in'], 'O gato dorme embaixo do trator.', '🐱🚜'),
  g('The hen is ___ the barn.', 'in', ['in', 'on', 'between'], 'A galinha está dentro do celeiro.', '🐔🛖'),
  g('The owl is ___ the roof of the barn.', 'on', ['on', 'in', 'under'], 'A coruja está em cima do telhado do celeiro.', '🦉🛖'),
  g('The goat is ___ to the pig.', 'next', ['next', 'behind', 'between'], 'A cabra está ao lado do porco.', '🐐🐷'),
  g('The sheep is ___ the two cows.', 'between', ['between', 'next', 'behind'], 'A ovelha está entre as duas vacas.', '🐄🐑🐄'),
  g('The chicks hide ___ the hen.', 'behind', ['behind', 'between', 'on'], 'Os pintinhos se escondem atrás da galinha.', '🐔🐤'),
  g('There ___ five pigs on the farm.', 'are', ['is', 'are', 'have'], 'Há cinco porcos na fazenda.', '🐷🐷🐷🐷🐷'),
  g('Where ___ the farmer keep the corn?', 'does', ['do', 'does', 'is'], 'Onde o fazendeiro guarda o milho?', '🧑‍🌾🌽'),
]
const FARM_SENT = [
  s('The cat is under the tractor', 'O gato está embaixo do trator', '🚜', 'sleep', '💤'),
  s('The hens sleep in the barn', 'As galinhas dormem no celeiro', '🛖', 'sleep'),
  s('The goat is next to the pig', 'A cabra está ao lado do porco', '🐐', 'walk'),
  s('The chick is behind the hen', 'O pintinho está atrás da galinha', '🐤', 'walk'),
  s('The farmer grows corn and potatoes', 'O fazendeiro planta milho e batata', '🌽', 'walk'),
  s('There are bees on the flowers', 'Tem abelhas nas flores', '🐝', 'fly'),
  s('The sheep is between two cows', 'A ovelha está entre duas vacas', '🐑', 'walk'),
  s('Where does the owl sleep?', 'Onde a coruja dorme?', '🦉', 'fly'),
]
const WORLD_FARM = place({
  id: 'l2-farm', place: 'Fazenda', placeEmoji: '🚜', title: 'Farm Life', subtitle: 'Vida na Fazenda',
  theme: 'forest', deco: ['🌻', '🌾', '🐄', '🏡'],
  lessons: lessons({
    id: 'l2-farm', words1: FARM_ANIMALS, words2: FARM, gaps: FARM_GAPS, sentences: FARM_SENT, review: HEALTH,
    titles: { w1: 'Animais da fazenda', w2: 'Na fazenda', gr: 'In, On, Under' }, icons: { w1: '🐷', w2: '🌽' },
  }),
})

/* ---------- 6. Beach: telling the time, when ---------- */
const BEACH_VERBS = [
  w('surf', 'surfar', '🏄', { anim: 'swim' }), w('dive', 'mergulhar', '🤿', { anim: 'swim' }),
  w('build', 'construir', '🧱', { anim: 'climb' }), w('relax', 'relaxar', '😎', { anim: 'sleep' }),
  w('sail', 'velejar', '⛵', { anim: 'wiggle' }), w('dig', 'cavar', '🪣', { anim: 'brush' }),
  w('collect', 'colecionar / juntar', '🧺', { anim: 'walk' }), w('float', 'boiar', '🛟', { anim: 'swim' }),
]
const BEACH = [
  w('wave', 'onda', '🌊'), w('shell', 'concha', '🐚'), w('crab', 'caranguejo', '🦀'), w('island', 'ilha', '🏝️'),
  w('umbrella', 'guarda-sol', '⛱️'), w('sunscreen', 'protetor solar', '🧴'), w('octopus', 'polvo', '🐙'), w('castle', 'castelo', '🏰'),
]
const BEACH_GAPS = [
  g('We go to the beach at nine ___.', "o'clock", ["o'clock", 'hours', 'clock'], 'Nós vamos à praia às nove horas.', '🕘🏖️'),
  g("What ___ is it? It is ten o'clock.", 'time', ['time', 'hour', 'clock'], 'Que horas são? São dez horas.', '🕙'),
  g("We have lunch ___ twelve o'clock.", 'at', ['at', 'in', 'on'], 'Nós almoçamos ao meio-dia.', '🕛🍱'),
  g('It is half ___ three.', 'past', ['past', 'to', 'and'], 'São três e meia.', '🕞'),
  g('___ do you surf? In the morning.', 'When', ['When', 'Where', 'What'], 'Quando você surfa? De manhã.', '🏄🌅'),
  g('My sister ___ shells on the sand.', 'collects', ['collect', 'collects', 'collecting'], 'Minha irmã junta conchas na areia.', '🐚'),
  g('We go home ___ the afternoon.', 'in', ['in', 'at', 'on'], 'Nós vamos para casa à tarde.', '🌇'),
  g('It ___ sunny and hot today.', 'is', ['is', 'are', 'has'], 'Hoje está ensolarado e quente.', '☀️'),
]
const BEACH_SENT = [
  s("We arrive at nine o'clock", 'Nós chegamos às nove horas', '🕘', 'walk'),
  s('My dad surfs in the morning', 'Meu pai surfa de manhã', '🏄', 'swim'),
  s('What time is it now?', 'Que horas são agora?', '⏰', 'wiggle'),
  s('It is half past ten', 'São dez e meia', '🕥', 'bounce'),
  s('We build a castle with sand', 'Nós construímos um castelo de areia', '🏰', 'climb'),
  s('I always use sunscreen at the beach', 'Eu sempre uso protetor solar na praia', '🧴', 'wiggle'),
  s('Do you see the big waves?', 'Você está vendo as ondas grandes?', '🌊', 'swim'),
  s('We go home at half past five', 'Nós vamos para casa às cinco e meia', '🕠', 'walk'),
]
const WORLD_BEACH = place({
  id: 'l2-beach', place: 'Praia', placeEmoji: '🏖️', title: 'Sun & Sea', subtitle: 'Sol e Mar',
  theme: 'weather', deco: ['☀️', '🌴', '🐬', '⛵'],
  lessons: lessons({
    id: 'l2-beach', words1: BEACH_VERBS, words2: BEACH, gaps: BEACH_GAPS, sentences: BEACH_SENT, review: SPORTS, verbs: true,
    titles: { w1: 'Na água', w2: 'Na areia', gr: 'Que horas são?' }, icons: { w1: '🏄', w2: '🐚' },
  }),
})

/* ---------- 7. Hobby club: possessives ('s, his, her, their) ---------- */
const HOBBY_VERBS = [
  w('paint', 'pintar', '🖌️', { anim: 'brush' }), w('bake', 'assar (bolo, biscoito)', '🧁', { anim: 'eat' }),
  w('sew', 'costurar', '🪡', { anim: 'wiggle' }), w('act', 'atuar (teatro)', '🎭', { anim: 'dance' }),
  w('juggle', 'fazer malabarismo', '🤹', { anim: 'wiggle' }), w('knit', 'tricotar', '🧶', { anim: 'brush' }),
  w('hike', 'fazer trilha', '🥾', { anim: 'walk' }), w('camp', 'acampar', '⛺', { anim: 'sleep' }),
]
const HOBBIES = [
  w('guitar', 'violão / guitarra', '🎸'), w('piano', 'piano', '🎹'), w('drum', 'tambor (bateria)', '🥁'), w('violin', 'violino', '🎻'),
  w('chess', 'xadrez', '♟️'), w('puzzle', 'quebra-cabeça', '🧩'), w('camera', 'câmera', '📷'), w('robot', 'robô', '🤖'),
]
const HOBBY_GAPS = [
  g('This is ___ guitar.', "Lily's", ["Lily's", 'Lilys', 'Lily'], 'Este é o violão da Lily.', '👧🎸'),
  g('Ben plays chess with ___ grandpa.', 'his', ['his', 'her', 'he'], 'O Ben joga xadrez com o avô dele.', '👦♟️👴'),
  g('Lily paints with ___ mom on Sundays.', 'her', ['his', 'her', 'she'], 'A Lily pinta com a mãe dela aos domingos.', '👧🖌️'),
  g('The twins love ___ new drum.', 'their', ['their', 'they', 'there'], 'Os gêmeos amam o tambor novo deles.', '👫🥁'),
  g("Is this ___ camera, Dad? Yes, it's mine.", 'your', ['your', 'you', 'yours'], 'Esta é a sua câmera, pai? Sim, é minha.', '📷'),
  g("My brother's robot ___ very cool.", 'is', ['is', 'are', 'has'], 'O robô do meu irmão é muito legal.', '🤖'),
  g('She ___ bakes cookies on Saturdays.', 'sometimes', ['sometimes', 'some', 'time'], 'Às vezes ela faz biscoitos aos sábados.', '🍪'),
  g('Leo ___ play the piano, but he can play the drums.', "can't", ["can't", "isn't", "don't"], 'O Leo não sabe tocar piano, mas sabe tocar bateria.', '🎹🥁'),
]
const HOBBY_SENT = [
  s("This is my sister's camera", 'Esta é a câmera da minha irmã', '📷', 'bounce'),
  s('Ben plays chess with his grandpa', 'O Ben joga xadrez com o avô dele', '♟️', 'read'),
  s('Lily paints pictures with her mom', 'A Lily pinta quadros com a mãe dela', '🖌️', 'brush'),
  s('Their band practices on Fridays', 'A banda deles ensaia às sextas', '🥁', 'dance'),
  s('My dad bakes cookies on Sundays', 'Meu pai faz biscoitos aos domingos', '🧁', 'eat'),
  s('Does your brother play the violin?', 'O seu irmão toca violino?', '🎻', 'sing'),
  s('I can juggle three balls', 'Eu sei fazer malabarismo com três bolas', '🤹', 'wiggle'),
  s('We sometimes camp in the mountains', 'Nós às vezes acampamos nas montanhas', '⛺', 'walk'),
]
const WORLD_HOBBIES = place({
  id: 'l2-hobbies', place: 'Clube de hobbies', placeEmoji: '🎭', title: 'Hobbies & Fun', subtitle: 'Passatempos e Diversão',
  theme: 'night', deco: ['🎸', '🧩', '🎲', '⭐'],
  lessons: lessons({
    id: 'l2-hobbies', words1: HOBBY_VERBS, words2: HOBBIES, gaps: HOBBY_GAPS, sentences: HOBBY_SENT, review: BEACH, verbs: true,
    titles: { w1: 'Passatempos', w2: 'Música e jogos', gr: "'s, His, Her" }, icons: { w1: '🖌️', w2: '🎸' },
  }),
})

/* ---------- 8. Pet shop: review of the whole level ---------- */
const PETS = [
  w('hamster', 'hamster', '🐹'), w('puppy', 'cachorrinho', '🐕'), w('kitten', 'gatinho', '🐈'), w('parrot', 'papagaio', '🦜'),
  w('turtle', 'tartaruga', '🐢'), w('lizard', 'lagarto', '🦎'), w('goldfish', 'peixinho dourado', '🐠'), w('mouse', 'ratinho', '🐭'),
]
const PET_CARE = [
  w('paw', 'pata', '🐾'), w('feather', 'pena', '🪶'), w('leash', 'guia (coleira)', '🦮'), w('toy', 'brinquedo', '🧸'),
  w('vet', 'veterinário(a)', '🧑‍⚕️'), w('shampoo', 'xampu', '🧴'), w('bowl', 'tigela', '🥣'), w('treat', 'petisco', '🍖'),
]
const PET_GAPS = [
  g('How many legs ___ a parrot have?', 'does', ['do', 'does', 'is'], 'Quantas patas um papagaio tem?', '🦜'),
  g('My kitten ___ like water.', "doesn't", ["don't", "doesn't", "isn't"], 'Meu gatinho não gosta de água.', '🐈💧'),
  g('The puppy sleeps ___ the sofa.', 'on', ['on', 'in', 'between'], 'O cachorrinho dorme no sofá.', '🐕🛋️'),
  g("We feed the goldfish ___ eight o'clock.", 'at', ['at', 'in', 'on'], 'Nós damos comida ao peixinho às oito horas.', '🐠🕗'),
  g("___ is your puppy's name? Max.", 'What', ['What', 'Who', 'Where'], 'Qual é o nome do seu cachorrinho? Max.', '🐕📛'),
  g('The kids wash ___ puppy every Saturday.', 'their', ['their', 'they', 'there'], 'As crianças dão banho no cachorrinho delas todo sábado.', '🧴🐕'),
  g('A parrot ___ talk and fly.', 'can', ['can', 'cans', 'is'], 'Um papagaio consegue falar e voar.', '🦜🗣️'),
  g('My mouse ___ eats cheese. Every day!', 'always', ['always', 'never', 'sometimes'], 'Meu ratinho sempre come queijo. Todo dia!', '🐭🧀'),
]
const PET_SENT = [
  s('My kitten sleeps on my bed', 'Meu gatinho dorme na minha cama', '🐈', 'sleep', '💤'),
  s("The puppy doesn't like shampoo", 'O cachorrinho não gosta de xampu', '🧴', 'wiggle'),
  s('How often do you feed it?', 'Com que frequência você dá comida a ele?', '🐠', 'eat'),
  s('Where does your turtle sleep?', 'Onde a sua tartaruga dorme?', '🐢', 'sleep'),
  s("This is my brother's hamster", 'Este é o hamster do meu irmão', '🐹', 'bounce'),
  s('We walk the puppy at seven', 'Nós levamos o cachorrinho para passear às sete', '🦮', 'walk'),
  s('The vet checks the puppy every month', 'O veterinário examina o cachorrinho todo mês', '🧑‍⚕️', 'walk'),
  s('My parrot can say hello', 'Meu papagaio sabe dizer olá', '🦜', 'sing'),
]
const WORLD_PETSHOP = place({
  id: 'l2-petshop', place: 'Pet shop', placeEmoji: '🐾', title: 'Pets & Care', subtitle: 'Bichos de Estimação',
  theme: 'home', deco: ['🦴', '🧸', '🐠', '🌼'],
  lessons: lessons({
    id: 'l2-petshop', words1: PETS, words2: PET_CARE, gaps: PET_GAPS, sentences: PET_SENT, review: FARM_ANIMALS,
    titles: { w1: 'Bichinhos', w2: 'Cuidados', gr: 'Revisão' }, icons: { w1: '🐹', w2: '🧸' },
  }),
})

export const WORLDS = [WORLD_PARK, WORLD_LIBRARY, WORLD_RESTAURANT, WORLD_HOSPITAL, WORLD_FARM, WORLD_BEACH, WORLD_HOBBIES, WORLD_PETSHOP]

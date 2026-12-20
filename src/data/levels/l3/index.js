// Level 3 · Viajante (A1+): travel, shopping and fun, with sentences of 6 to 9 words.
// Ids (L3, l3-..., l3g1...) are in the saves: never change them.
import { WORLDS } from './places.js'
import { GRAMMAR } from './grammar.js'
import { DIALOGUES } from './dialogues.js'
import { STORIES } from './stories.js'

export default {
  id: 'L3',
  order: 3,
  title: 'Viajante',
  badge: '✈️',
  color: '#1e88e5',
  cefr: 'A1+',
  goal: 'Contar o que está acontecendo e comparar coisas com frases de 6 a 9 palavras',
  can: 'Right now we are taking the train. It is faster than the bus!',
  topics: ['viagem', 'hotel', 'trem e cidade', 'compras e preços', 'cinema', 'parque de diversões', 'clima e estações', 'lanchonete', 'comparações', 'pedidos educados'],
  worlds: WORLDS,
  grammar: GRAMMAR,
  dialogues: DIALOGUES,
  stories: STORIES,
  homeMissions: [
    ['📸', 'Olhe ao redor e diga 3 coisas que as pessoas da casa estão fazendo agora: "Mom is cooking. Dad is reading."'],
    ['🔄', 'Diga uma coisa que você faz todo dia e o que você está fazendo agora: "I read every day. Now I am playing."'],
    ['✈️', 'Imagine uma viagem e diga para onde você quer ir e o que quer fazer lá: "I want to go to... I want to see..."'],
    ['❤️', 'Diga 2 coisas que você adora fazer e 1 que você odeia: "I love swimming. I hate waiting."'],
    ['📏', 'Compare pessoas ou coisas da casa: "My dad is taller than my mom. The sofa is bigger than the chair."'],
    ['🛒', 'Abra a geladeira ou o armário e diga o que tem e o que não tem: "We have some milk. We don\'t have any eggs."'],
    ['💲', 'Brinque de lojinha com alguém da família: pergunte "How much is this?" e responda o preço em inglês.'],
    ['🍦', 'Na hora do lanche, peça com educação em inglês: "Can I have some juice, please?" ou "I\'d like a sandwich, please."'],
    ['🌦️', 'Olhe pela janela e diga como está o tempo agora: "It is raining." ou "It is sunny and hot."'],
    ['🎬', 'Pergunte a alguém da família "What kind of movies do you like?" e responda também: "I like funny movies."'],
  ],
}

// Level 2 · Aventureiro (A1): routine, hobbies and places, with sentences of 5 to 7 words.
// Ids (L2, l2-..., l2g1...) are in the saves: never change them.
import { WORLDS } from './places.js'
import { GRAMMAR } from './grammar.js'
import { DIALOGUES } from './dialogues.js'
import { STORIES } from './stories.js'

export default {
  id: 'L2',
  order: 2,
  title: 'Aventureiro',
  badge: '🧭',
  color: '#2f9e6e',
  cefr: 'A1',
  goal: 'Falar da rotina e dos gostos com frases de 5 a 7 palavras',
  can: 'I usually play soccer on Saturdays.',
  topics: ['esportes', 'biblioteca', 'restaurante', 'saúde e corpo', 'fazenda', 'praia', 'hobbies', 'bichos de estimação', 'rotina', 'horas'],
  worlds: WORLDS,
  grammar: GRAMMAR,
  dialogues: DIALOGUES,
  stories: STORIES,
  homeMissions: [
    ['⏰', 'Conte em inglês a que horas você acorda e vai dormir: "I wake up at seven o\'clock."'],
    ['🔁', 'Diga 3 coisas que você sempre faz e 1 que você nunca faz: "I always... / I never..."'],
    ['🛏️', 'Escolha 3 objetos da casa e diga onde estão: "The ball is under the bed."'],
    ['👨‍👩‍👧', 'Pergunte a alguém da família "Do you like pizza?" e ensine a responder "Yes, I do." ou "No, I don\'t."'],
    ['🍽️', 'No almoço ou no jantar, diga em inglês o que tem no prato: "I have rice, beans and chicken."'],
    ['🕒', 'Olhe o relógio 3 vezes hoje e diga a hora em inglês: "It is half past four."'],
    ['🐶', 'Fale de um bicho (seu ou de alguém): "His name is... He eats... He sleeps on..."'],
    ['⚽', 'Conte o seu esporte ou hobby favorito e quando você pratica: "I play soccer on Saturdays."'],
    ['📚', 'Pegue um livro e faça 3 perguntas sobre ele com What, Where e Who.'],
    ['🎒', 'Diga de quem são as coisas da casa: "This is my mom\'s phone. That is my brother\'s cap."'],
  ],
}

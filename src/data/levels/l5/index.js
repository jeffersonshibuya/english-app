// Level 5 · Mestre (A2+): plans, predictions and opinions, with sentences up to about 12 words
// and short paragraphs. Ids (L5, l5-..., l5g1...) are in the saves: never change them.
import { WORLDS } from './places.js'
import { GRAMMAR } from './grammar.js'
import { DIALOGUES } from './dialogues.js'
import { STORIES } from './stories.js'

export default {
  id: 'L5',
  order: 5,
  title: 'Mestre',
  badge: '🏆',
  color: '#f9a825',
  cefr: 'A2+',
  goal: 'Falar de planos e opiniões e escrever um parágrafo curto',
  can: 'Next year I am going to visit my grandma.',
  topics: ['oceano e meio ambiente', 'vida saudável', 'países e línguas', 'espaço e ciência', 'receitas', 'tecnologia e futuro', 'profissões e sonhos', 'formatura e sentimentos'],
  worlds: WORLDS,
  grammar: GRAMMAR,
  dialogues: DIALOGUES,
  stories: STORIES,
  homeMissions: [
    ['🗓️', 'Escreva 3 frases em inglês sobre os seus planos para o fim de semana: "On Saturday I am going to..."'],
    ['🔮', 'Faça 3 previsões para amanhã com will e won\'t: "I think it will be sunny. We won\'t go to school."'],
    ['🏆', 'Escolha 3 pessoas ou coisas da casa e compare com superlativos: "Dad is the tallest person in my family."'],
    ['🩺', 'Dê 3 conselhos de saúde para alguém da família: "You should drink more water. You shouldn\'t..."'],
    ['📏', 'Escreva 3 regras da sua casa em inglês: "We must... / We mustn\'t... / We don\'t have to..."'],
    ['👩‍🍳', 'Ajude a fazer uma receita e diga os passos em inglês: "First, mix the flour. Then, add the eggs."'],
    ['🌍', 'Escolha um país e diga 3 coisas sobre ele: a capital, a língua e o que você vai fazer lá um dia.'],
    ['💭', 'Escreva um parágrafo curto (4 frases) sobre a profissão dos seus sonhos e por quê: "I want to be... because..."'],
    ['🌧️', 'Complete em inglês 3 frases com "If...": "If it rains tomorrow, I will..."'],
    ['👍', 'Pergunte a opinião de alguém da família sobre um filme ou comida e responda também: "I think... because..."'],
  ],
}

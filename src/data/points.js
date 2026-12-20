// Points: earned by studying, traded for real prizes the parents give.
// Tuned so prizes take steady effort: the cheapest takes a few days, the biggest about 5 to 6 weeks.
import { today } from '../lib/storage'

export const RULES = {
  perStar: 5, // each NEW star in a lesson (first time with 3 stars = 15)
  mission: 20, // daily mission, once a day
  practice: 5, // mistake practice
  game: 2, // a round in the games room
  replay: 1,
  home: 10, // real-life mission at home, confirmed by a parent, once a day
  story: 10, // a story answered with no mistakes, once per story // replaying a lesson that already has 3 stars
  extrasPerDay: 15, // practice + games + replays together, per day
  streakBonus: 30, // every 7 days in a row
}

export const DEFAULT_REWARDS = [
  { id: 'r1', emoji: '🍦', name: 'Tomar sorvete', cost: 150 },
  { id: 'r2', emoji: '🚲', name: 'Andar de bicicleta no parque', cost: 200 },
  { id: 'r3', emoji: '🍇', name: 'Tomar açaí', cost: 250 },
  { id: 'r4', emoji: '🍕', name: 'Escolher o jantar', cost: 300 },
  { id: 'r5', emoji: '🧸', name: 'Brinquedo de até R$ 10', cost: 400 },
  { id: 'r6', emoji: '🎁', name: 'Brinquedo de até R$ 20', cost: 800 },
  { id: 'r7', emoji: '🏆', name: 'Brinquedo de até R$ 50', cost: 1800 },
]

export const DEFAULT_FAMILY = { emoji: '🎬', name: 'Cinema em família', cost: 1500 }

export const HOW_TO_EARN = [
  ['⭐', `${RULES.perStar} pontos por estrela nova numa fase`],
  ['📅', `${RULES.mission} pontos na Missão do dia`],
  ['🏠', `${RULES.home} pontos na Missão em casa (toque em Fiz! e os pais confirmam)`],
  ['📖', `${RULES.story} pontos por historinha sem erros (uma vez cada)`],
  ['🔥', `${RULES.streakBonus} pontos a cada 7 dias seguidos jogando`],
  ['🎮', `Jogos, treino dos erros e repetir fases: até ${RULES.extrasPerDay} pontos por dia`],
]

// Extra points (games, practice, replays) share a daily limit.
export function addExtra(p, want) {
  const day = today()
  const used = p.extras?.day === day ? p.extras.n : 0
  const got = Math.max(0, Math.min(want, RULES.extrasPerDay - used))
  return { got, extras: { day, n: used + got } }
}

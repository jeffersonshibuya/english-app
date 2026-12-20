import { LEVELS } from './levels/index.js'
import { streak } from '../lib/storage'

const totalStars = (p) => Object.values(p.stars).reduce((a, b) => a + b, 0)
const worldDone = (p, w) => w.levels.every((l) => p.stars[l.id])
const perfectCount = (p) => Object.values(p.stars).filter((s) => s === 3).length

// Medals are computed from the profile; `medals` on the profile remembers which were already shown.
export const MEDALS = [
  { id: 'first', icon: '🥉', title: 'Primeira fase', desc: 'Complete sua primeira fase', test: (p) => totalStars(p) > 0 },
  { id: 'perfect', icon: '💎', title: 'Perfeito!', desc: 'Ganhe 3 estrelas numa fase', test: (p) => perfectCount(p) >= 1 },
  { id: 'perfect10', icon: '👑', title: 'Rei das estrelas', desc: 'Ganhe 3 estrelas em 10 fases', test: (p) => perfectCount(p) >= 10 },
  { id: 'stars30', icon: '🌟', title: '30 estrelas', desc: 'Junte 30 estrelas', test: (p) => totalStars(p) >= 30 },
  { id: 'stars90', icon: '🌠', title: '90 estrelas', desc: 'Junte 90 estrelas', test: (p) => totalStars(p) >= 90 },
  { id: 'streak3', icon: '🔥', title: '3 dias seguidos', desc: 'Jogue 3 dias seguidos', test: (p) => streak(p.days) >= 3 },
  { id: 'streak7', icon: '🚀', title: 'Uma semana!', desc: 'Jogue 7 dias seguidos', test: (p) => streak(p.days) >= 7 },
  { id: 'practice', icon: '💪', title: 'Não desiste', desc: 'Faça um treino dos erros', test: (p) => (p.practiced ?? 0) >= 1 },
  { id: 'reward1', icon: '🎁', title: 'Primeiro prêmio', desc: 'Troque pontos por um prêmio', test: (p) => (p.redeemed?.length ?? 0) > 0 },
  { id: 'points500', icon: '🪙', title: 'Juntador', desc: 'Ganhe 500 pontos no total', test: (p) => (p.pointsTotal ?? 0) >= 500 },
  { id: 'puzzle1', icon: '🧩', title: 'Montador', desc: 'Complete um quebra-cabeça', test: (p) => Object.values(p.puzzles ?? {}).some((z) => (z.placed ?? []).length >= 9) },
  { id: 'mission1', icon: '⭐', title: 'Missão cumprida', desc: 'Faça uma Missão do dia', test: (p) => (p.missions ?? []).length >= 1 },
  { id: 'mission5', icon: '🎯', title: 'Agente secreto', desc: 'Faça 5 Missões do dia', test: (p) => (p.missions ?? []).length >= 5 },
  // one medal per level test passed, and one per place completed (ids of Level 1 places never change)
  ...LEVELS.map((lv) => ({
    id: `level-${lv.id}`,
    icon: lv.badge,
    title: `${lv.title}`,
    desc: `Passe na prova do Nível ${lv.order}`,
    test: (p) => (p.levelsPassed ?? []).includes(lv.id),
  })),
  ...LEVELS.flatMap((lv) => lv.worlds.map((w, i) => ({
    id: `world-${w.id}`,
    icon: lv.order === 1 ? w.emoji : w.placeEmoji,
    title: lv.order === 1 ? `Mundo ${i + 1}` : w.place,
    desc: lv.order === 1 ? `Complete ${w.title}` : `Complete ${w.place} (Nível ${lv.order})`,
    test: (p) => worldDone(p, w),
  }))),
]

export const earnedMedals = (p) => MEDALS.filter((m) => m.test(p)).map((m) => m.id)

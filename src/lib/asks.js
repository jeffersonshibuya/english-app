// Things a child asks the parents to confirm. Answered in Área dos pais > Prêmios, behind the
// parents' PIN (no more multiplication question on the child's screens).
// Saved per child in profile.asks (sync: map, newest change per request wins):
//   trade: { kind: 'trade', rewardId, wishId, emoji, name, cost, at, status, note, decidedAt }
//   home:  { kind: 'home', day, emoji, name, at, status, note, decidedAt }   (id: home-<day>, one per day)
// status: 'pending' | 'approved' | 'declined'
import { RULES } from '../data/points'
import { earnedMedals } from '../data/medals'

const now = () => new Date().toISOString()
export const askList = (p) => Object.entries(p?.asks ?? {}).map(([id, a]) => ({ id, ...a })).sort((a, b) => (a.at < b.at ? 1 : -1))
export const pendingAsks = (p) => askList(p).filter((a) => a.status === 'pending')
// points held by trades waiting for the parents
export const reserved = (p) => pendingAsks(p).filter((a) => a.kind === 'trade').reduce((n, a) => n + (a.cost ?? 0), 0)
export const pendingTrade = (p, rewardId) => pendingAsks(p).some((a) => a.kind === 'trade' && a.rewardId === rewardId)
export const homeAsk = (p, day) => p?.asks?.[`home-${day}`]

const put = (p, id, a) => ({ ...p, asks: { ...(p.asks ?? {}), [id]: a } })

export const askTrade = (p, r) => {
  if (pendingTrade(p, r.id) || (p.points ?? 0) - reserved(p) < r.cost) return p
  const a = { kind: 'trade', rewardId: r.id, emoji: r.emoji, name: r.name, cost: r.cost, at: now(), status: 'pending' }
  if (r.wishId) a.wishId = r.wishId
  return put(p, `t${Date.now().toString(36)}`, a)
}
export const askHome = (p, day, [emoji, name]) => {
  if (p.homeDays?.includes(day) || homeAsk(p, day)?.status === 'pending') return p
  return put(p, `home-${day}`, { kind: 'home', day, emoji, name, at: now(), status: 'pending' })
}

// Trade the prize now (also used when the parents trade it straight from their area).
export const redeem = (p, r) => {
  const wishes = r.wishId && p.wishes?.[r.wishId] ? { ...p.wishes, [r.wishId]: { ...p.wishes[r.wishId], status: 'done' } } : p.wishes
  const np = { ...p, wishes, points: (p.points ?? 0) - r.cost, redeemed: [...(p.redeemed ?? []), { uid: crypto.randomUUID?.() ?? `${r.id}-${Date.now()}`, id: r.id, emoji: r.emoji, name: r.name, cost: r.cost, date: now() }] }
  const earned = earnedMedals(np)
  return { ...np, medals: [...(np.medals ?? []), ...earned.filter((m) => !(np.medals ?? []).includes(m))] }
}

// Approving applies the effect: a trade spends the points, a home mission gives them.
export const approveAsk = (p, id) => {
  const a = p.asks?.[id]
  if (!a || a.status !== 'pending') return p
  let np = p
  if (a.kind === 'trade') {
    if ((p.points ?? 0) < a.cost) return p
    np = redeem(p, { id: a.rewardId, wishId: a.wishId, emoji: a.emoji, name: a.name, cost: a.cost })
  } else if (a.kind === 'home' && !p.homeDays?.includes(a.day)) {
    np = { ...p, homeDays: [...(p.homeDays ?? []), a.day].slice(-60), points: (p.points ?? 0) + RULES.home, pointsTotal: (p.pointsTotal ?? 0) + RULES.home }
  }
  return put(np, id, { ...a, status: 'approved', decidedAt: now() })
}
export const declineAsk = (p, id, note = '') => {
  const a = p.asks?.[id]
  if (!a) return p
  return put(p, id, { ...a, status: 'declined', note: note.trim(), decidedAt: now() })
}

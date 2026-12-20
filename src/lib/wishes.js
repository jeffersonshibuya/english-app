// Prize requests: a child asks for a prize of their own; a parent approves it (and says how many
// points it costs) or declines it. Saved per child in profile.wishes, one entry per request,
// so requests and answers from different devices merge (sync: map, newest change per request wins).
//   { emoji, name, why, at, status: 'pending' | 'approved' | 'declined' | 'done', cost, note, decidedAt }
export const MAX_PENDING = 3 // a child can have at most this many requests waiting

export const wishList = (p) => Object.entries(p?.wishes ?? {}).map(([id, w]) => ({ id, ...w })).sort((a, b) => (a.at < b.at ? 1 : -1))
export const pendingWishes = (p) => wishList(p).filter((w) => w.status === 'pending')
// Approved requests become prizes of that child only (same shape as the family's prize list).
export const wishRewards = (p) => wishList(p).filter((w) => w.status === 'approved').map((w) => ({ id: `wish-${w.id}`, wishId: w.id, emoji: w.emoji, name: w.name, cost: w.cost, mine: true }))

export const addWish = (p, { emoji, name, why }) => {
  const id = `w${Date.now().toString(36)}`
  return { ...p, wishes: { ...(p.wishes ?? {}), [id]: { emoji, name: name.trim(), why: why?.trim() || '', at: new Date().toISOString(), status: 'pending' } } }
}
export const decideWish = (p, id, change) => {
  const w = p.wishes?.[id]
  if (!w) return p
  return { ...p, wishes: { ...p.wishes, [id]: { ...w, ...change, decidedAt: new Date().toISOString() } } }
}

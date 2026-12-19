// Built avatars ("Monte seu avatar"): saved as 'av1:' + the chosen item ids, e.g.
//   av1:skin=s2.face=round.eyes=big.mouth=smile.hair=short.hairColor=h2.top=tee.topColor=c1.hat=none.acc=none.bg=lilac.pet=none
// Only known ids are kept, so a saved string can never inject anything into the picture.
import { DEFAULT_LOOK, LOOK_KEYS, listFor, SKINS, HAIR_COLORS, TOP_COLORS, FACES, EYES, MOUTHS, HAIR, TOPS, HATS, ACCS, BGS, PETS } from '../data/avatarParts'
import { earnedMedals } from '../data/medals'

export const isLook = (a) => typeof a === 'string' && a.startsWith('av1:')

export function decodeLook(value) {
  const look = { ...DEFAULT_LOOK }
  if (!isLook(value)) return look
  value
    .slice(4)
    .split('.')
    .forEach((pair) => {
      const [k, v] = pair.split('=')
      if (LOOK_KEYS.includes(k) && listFor(k).some((i) => i.id === v)) look[k] = v
    })
  return look
}

export const encodeLook = (look) => 'av1:' + LOOK_KEYS.map((k) => `${k}=${look[k] ?? DEFAULT_LOOK[k]}`).join('.')

const find = (list, id) => list.find((i) => i.id === id) ?? list[0]
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1, 7), 16)
  const ch = (s) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)))
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`
}

// The whole picture as SVG markup (100 x 100), built only from our own part definitions.
export function lookSvg(value) {
  const L = decodeLook(value)
  const top = find(TOP_COLORS, L.topColor).color
  const c = { skin: find(SKINS, L.skin).color, hair: find(HAIR_COLORS, L.hairColor).color, top, dark: shade(top, 0.7) }
  const part = (list, id, side) => find(list, id)[side]?.(c) ?? ''
  const ear = `<circle cx="26" cy="46" r="5" fill="${c.skin}"/><circle cx="74" cy="46" r="5" fill="${c.skin}"/>`
  const neck = `<rect x="44" y="62" width="12" height="12" rx="4" fill="${shade(c.skin, 0.9)}"/>`
  return [
    part(BGS, L.bg, 'back'),
    part(ACCS, L.acc, 'back'),
    part(HAIR, L.hair, 'back'),
    neck,
    part(TOPS, L.top, 'front'),
    ear,
    part(FACES, L.face, 'front'),
    part(EYES, L.eyes, 'front'),
    part(MOUTHS, L.mouth, 'front'),
    part(HAIR, L.hair, 'front'),
    part(ACCS, L.acc, 'front'),
    part(HATS, L.hat, 'front'),
    part(PETS, L.pet, 'front'),
  ].join('')
}

// What a player has reached, for unlocking items (nothing is ever spent).
export function progressOf(profile) {
  if (!profile) return { stars: 0, medals: 0, days: 0 }
  return {
    stars: Object.values(profile.stars ?? {}).reduce((a, b) => a + b, 0),
    medals: earnedMedals({ stars: {}, days: [], ...profile }).length,
    days: (profile.days ?? []).length,
  }
}

export const UNIT = { stars: '⭐', medals: '🏅', days: 'dias' }
export const NEED_TEXT = { stars: 'estrelas', medals: 'medalhas', days: 'dias jogados' }
const ONE_TEXT = { stars: 'estrela', medals: 'medalha', days: 'dia jogado' }
export const needText = (kind, n) => `${n} ${(n === 1 ? ONE_TEXT : NEED_TEXT)[kind]}`

// null when unlocked, otherwise { kind, need, have, left }
export function lockOf(item, progress) {
  const [kind, need] = Object.entries(item.unlock ?? {})[0] ?? []
  if (!kind) return null
  const have = progress[kind] ?? 0
  return have >= need ? null : { kind, need, have, left: need - have }
}

// The next item to unlock (smallest amount left), for "faltam 12 ⭐ para a coroa".
export function nextUnlock(progress) {
  const all = [SKINS, HAIR_COLORS, TOP_COLORS, FACES, EYES, MOUTHS, HAIR, TOPS, HATS, ACCS, BGS, PETS].flat()
  return all
    .map((item) => ({ item, lock: lockOf(item, progress) }))
    .filter((x) => x.lock)
    .sort((a, b) => a.lock.left - b.lock.left)[0] ?? null
}

// Items unlocked between two progress snapshots (for the "novo item" celebration).
export function newlyUnlocked(before, after) {
  const all = [SKINS, HAIR_COLORS, TOP_COLORS, FACES, EYES, MOUTHS, HAIR, TOPS, HATS, ACCS, BGS, PETS].flat()
  return all.filter((item) => item.unlock && lockOf(item, before) && !lockOf(item, after))
}

// A random look using only unlocked items.
export function randomLook(progress) {
  const look = {}
  LOOK_KEYS.forEach((k) => {
    const open = listFor(k).filter((i) => !lockOf(i, progress))
    look[k] = open[Math.floor(Math.random() * open.length)].id
  })
  return encodeLook(look)
}

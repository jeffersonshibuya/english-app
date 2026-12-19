// Built avatars ("Monte seu avatar"): saved as 'av1:' + the chosen item ids, e.g.
//   av1:skin=s2.face=round.eyes=big.mouth=smile.hair=short.hairColor=h2.top=tee.topColor=c1.hat=none.acc=none.bg=lilac.pet=none
// Newer keys (eyeColor, brows, nose, cheeks, hatColor, photo) are optional: an old string gets their
// defaults, which draw nothing new, so it looks exactly the same.
// Only known ids are kept, and color keys also accept a strict '#rrggbb' ("Cor livre"), so a saved
// (or synced) string can never inject anything into the picture.
import {
  DEFAULT_LOOK, LOOK_KEYS, COLOR_KEYS, ALL_ITEMS, listFor,
  SKINS, HAIR_COLORS, EYE_COLORS, TOP_COLORS, HAT_COLORS,
  FACES, EYES, MOUTHS, BROWS, NOSES, CHEEKS, HAIR, TOPS, HATS, ACCS, BGS, PETS,
  EXPRESSION_MOUTHS, TEAR,
} from '../data/avatarParts'
import { earnedMedals } from '../data/medals'

export const isLook = (a) => typeof a === 'string' && a.startsWith('av1:')
export const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)

// The stored form of `v` for `key`, or the default when it is not allowed.
function clean(key, v) {
  const s = v == null ? '' : String(v)
  if (key === 'photo') return s === '1' ? '1' : '0'
  if (COLOR_KEYS.includes(key) && isHex(s)) return s.toLowerCase()
  return (listFor(key) ?? []).some((i) => i.id === s) ? s : DEFAULT_LOOK[key]
}

export function decodeLook(value) {
  const look = { ...DEFAULT_LOOK }
  if (!isLook(value)) return look
  value
    .slice(4)
    .split('.')
    .forEach((pair) => {
      const [k, v] = pair.split('=')
      if (LOOK_KEYS.includes(k)) look[k] = clean(k, v)
    })
  return look
}

export const encodeLook = (look) => 'av1:' + LOOK_KEYS.map((k) => `${k}=${clean(k, look?.[k])}`).join('.')

const find = (list, id) => list.find((i) => i.id === id) ?? list[0]
// A palette id or a checked custom hex -> '#rrggbb'.
const colorOf = (list, v) => (isHex(v) ? v : find(list, v).color)
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1, 7), 16)
  const ch = (s) => Math.max(0, Math.min(255, Math.round(((n >> s) & 255) * f)))
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`
}
// Accepts an 'av1:' string or a look object; both come out checked.
const asLook = (v) => (typeof v === 'string' ? decodeLook(v) : decodeLook(encodeLook({ ...DEFAULT_LOOK, ...(v ?? {}) })))

// The colors every part receives.
function colorsOf(L) {
  const skin = colorOf(SKINS, L.skin)
  const hair = colorOf(HAIR_COLORS, L.hairColor)
  const top = colorOf(TOP_COLORS, L.topColor)
  const hat = L.hatColor === 'auto' ? top : colorOf(HAT_COLORS.slice(1), L.hatColor)
  return {
    skin, skinShade: shade(skin, 0.82), hair, brow: shade(hair, 0.75), eye: colorOf(EYE_COLORS, L.eyeColor),
    top, dark: shade(top, 0.7), hat, hatDark: shade(hat, 0.7),
  }
}
const parts = (c) => (list, id, side) => find(list, id)[side]?.(c) ?? ''

// Where the drawn face sits in the 100 x 100 picture. The photo avatar uses these to line up
// a face photo under the hat / accessory layers. Head: circle at (50, 44), radius 24.
export const FACE_ANCHORS = Object.freeze({
  viewBox: '0 0 100 100',
  leftEye: [41, 44], // on the viewer's left
  rightEye: [59, 44],
  noseTip: [50, 50],
  chin: [50, 68], // bottom of the round head
  forehead: [50, 26], // hairline, where hat brims sit
})

// Only the things worn on top of a face (for the photo avatar), as SVG text in FACE_ANCHORS space:
//   back: behind the head, over the background (e.g. the cape)
//   face: glasses / masks and the hat, drawn over the face
//   pet:  the bichinho in the bottom-right corner
// Accepts a look object or an 'av1:' string. Same safety as lookSvg: only our own parts.
export function accessoryLayers(lookOrValue) {
  const L = asLook(lookOrValue)
  const p = parts(colorsOf(L))
  return {
    back: p(ACCS, L.acc, 'back'),
    face: p(ACCS, L.acc, 'front') + p(HATS, L.hat, 'front'),
    pet: p(PETS, L.pet, 'front'),
  }
}

// For the photo avatar's realistic parts (src/photo/realParts.js): the chosen hat / accessory ids
// (already checked against our lists) and the colors, plus the drawn pet for the corner.
export function photoLook(lookOrValue) {
  const L = asLook(lookOrValue)
  const c = colorsOf(L)
  return { hat: L.hat, acc: L.acc, colors: c, pet: parts(c)(PETS, L.pet, 'front') }
}

// Expressions for game reactions. 'idle' = the kid's own face.
export const EXPRESSIONS = ['idle', 'happy', 'sad', 'wow']

// The whole picture as SVG markup (100 x 100), built only from our own part definitions.
// Everything but the background sits in <g class="av-body"> and the eyes in <g class="av-eyes">,
// so CSS can make the avatar breathe and blink (see .avatar-look.anim in index.css).
export function lookSvg(value, { expression = 'idle' } = {}) {
  const L = asLook(value)
  const c = colorsOf(L)
  const p = parts(c)
  const ear = `<circle cx="26" cy="46" r="5" fill="${c.skin}"/><circle cx="74" cy="46" r="5" fill="${c.skin}"/>`
  const neck = `<rect x="44" y="62" width="12" height="12" rx="4" fill="${shade(c.skin, 0.9)}"/>`

  let eyes = p(EYES, L.eyes, 'front')
  let mouth = p(MOUTHS, L.mouth, 'front')
  let brows = p(BROWS, L.brows, 'front')
  let extra = ''
  if (expression === 'happy') {
    eyes = p(EYES, 'happy', 'front')
    mouth = p(MOUTHS, 'grin', 'front')
  } else if (expression === 'sad') {
    brows = p(BROWS, 'worried', 'front')
    mouth = EXPRESSION_MOUTHS.frown()
    extra = TEAR
  } else if (expression === 'wow') {
    brows = p(BROWS, 'raised', 'front')
    mouth = p(MOUTHS, 'oh', 'front')
  }

  return [
    p(BGS, L.bg, 'back'),
    '<g class="av-body">',
    p(ACCS, L.acc, 'back'),
    p(HAIR, L.hair, 'back'),
    neck,
    p(TOPS, L.top, 'front'),
    ear,
    p(FACES, L.face, 'front'),
    p(CHEEKS, L.cheeks, 'front'),
    p(NOSES, L.nose, 'front'),
    `<g class="av-eyes">${eyes}</g>`,
    mouth,
    extra,
    p(HAIR, L.hair, 'front'),
    brows,
    p(ACCS, L.acc, 'front'),
    p(HATS, L.hat, 'front'),
    '</g>',
    p(PETS, L.pet, 'front'),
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
  return ALL_ITEMS
    .map((item) => ({ item, lock: lockOf(item, progress) }))
    .filter((x) => x.lock)
    .sort((a, b) => a.lock.left - b.lock.left)[0] ?? null
}

// Items unlocked between two progress snapshots (for the "novo item" celebration).
export function newlyUnlocked(before, after) {
  return ALL_ITEMS.filter((item) => item.unlock && lockOf(item, before) && !lockOf(item, after))
}

// A random look using only unlocked palette items. The photo flag is kept from `keep`.
export function randomLook(progress, keep = {}) {
  const look = {}
  LOOK_KEYS.forEach((k) => {
    if (k === 'photo') {
      look.photo = keep.photo ?? DEFAULT_LOOK.photo
      return
    }
    const open = listFor(k).filter((i) => !lockOf(i, progress))
    look[k] = open[Math.floor(Math.random() * open.length)].id
  })
  return encodeLook(look)
}

// How hats and accessories sit on a face PHOTO.
//   accessories (glasses, masks...): the drawn eyes are mapped onto the eyes found in the photo.
//   hats: a "head frame" (face width = 100, origin at the top of the forehead) is moved, turned
//         and scaled onto the photo's forehead point and face width, so a hat covers the head and
//         hair instead of following the cartoon head's size. Kids can nudge it (record.adjust).
import { photoLook } from '../lib/avatarLook'
import { REAL_ACCS, REAL_HATS } from './realParts'
import { HATS, ACCS } from '../data/avatarParts'

export const FACE_ANCHORS = {
  viewBox: 100,
  leftEye: [41, 44], // as seen in the picture (image left)
  rightEye: [59, 44],
}

// Manual nudge for the hat, saved with the photo (only on this device).
export const ADJUST_DEFAULT = { x: 0, y: 0, s: 1 }
export const ADJUST_LIMITS = { x: [-40, 40], y: [-60, 60], s: [0.6, 1.6] }
const clamp = (v, [lo, hi], d) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d)
export const cleanAdjust = (a) => ({
  x: clamp(a?.x, ADJUST_LIMITS.x, 0),
  y: clamp(a?.y, ADJUST_LIMITS.y, 0),
  s: clamp(a?.s, ADJUST_LIMITS.s, 1),
})

// { acc, hat, corner } SVG for a look over a photo; `u` makes the gradient ids unique.
// Hats/accessories with a realistic version use it; any other (new) part falls back to the drawn one.
export function accessoryLayers(value, u = 'p') {
  const { hat, acc, colors, pet } = photoLook(value)
  const drawn = (list, id) => list.find((i) => i.id === id)?.front?.(colors) ?? ''
  return {
    acc: REAL_ACCS[acc] ? REAL_ACCS[acc](colors, `${u}a`) : drawn(ACCS, acc),
    hat: REAL_HATS[hat] ? REAL_HATS[hat](colors, `${u}h`) : '',
    hatDrawn: REAL_HATS[hat] ? '' : drawn(HATS, hat), // drawn-frame fallback, fitted like accessories
    corner: pet,
  }
}

// Similarity transform (scale + rotation + move) taking drawn points a1, a2 to photo points b1, b2.
// Returns SVG matrix(a b c d e f).
export function fitMatrix(a1, a2, b1, b2) {
  const dx = a2[0] - a1[0]
  const dy = a2[1] - a1[1]
  const px = b2[0] - b1[0]
  const py = b2[1] - b1[1]
  const s = Math.hypot(px, py) / Math.hypot(dx, dy)
  const t = Math.atan2(py, px) - Math.atan2(dy, dx)
  const a = s * Math.cos(t)
  const b = s * Math.sin(t)
  const e = b1[0] - (a * a1[0] - b * a1[1])
  const f = b1[1] - (b * a1[0] + a * a1[1])
  return [a, b, -b, a, e, f]
}
export const applyMatrix = ([a, b, c, d, e, f], [x, y]) => [a * x + c * y + e, b * x + d * y + f]

const K = FACE_ANCHORS.viewBox
const eyesOf = (lm) => (lm?.leftEye && lm?.rightEye ? [lm.leftEye, lm.rightEye] : [[0.41, 0.44], [0.59, 0.44]])

// Accessories: drawn eyes -> photo eyes. No landmarks = no change.
export function photoMatrix(landmarks) {
  const [l, r] = eyesOf(landmarks)
  return fitMatrix(FACE_ANCHORS.leftEye, FACE_ANCHORS.rightEye, [l[0] * K, l[1] * K], [r[0] * K, r[1] * K])
}

// Hats: head frame -> photo. Uses the forehead point and the face width when the photo has them;
// older photos (only eyes) get them estimated from the eyes.
export function hatMatrix(landmarks, adjust) {
  const [l, r] = eyesOf(landmarks)
  const ex = r[0] - l[0]
  const ey = r[1] - l[1]
  const eyeDist = Math.hypot(ex, ey) || 0.18
  const t = Math.atan2(ey, ex)
  const up = [Math.sin(t), -Math.cos(t)] // perpendicular to the eye line, toward the top of the head
  const width = landmarks?.faceWidth > 0 ? landmarks.faceWidth : eyeDist * 2.25
  let top = landmarks?.forehead
  if (!top) {
    const m = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2]
    top = [m[0] + up[0] * eyeDist * 0.9, m[1] + up[1] * eyeDist * 0.9]
  }
  const adj = cleanAdjust(adjust)
  const s = (width * K) / 100 * adj.s
  const a = s * Math.cos(t)
  const b = s * Math.sin(t)
  // head-frame point (x, y) -> photo: origin + R*S*(x + adj.x, y + adj.y)
  const e = top[0] * K + a * adj.x - b * adj.y
  const f = top[1] * K + b * adj.x + a * adj.y
  return [a, b, -b, a, e, f]
}

// Where the face is in the drawn avatar (100 x 100 box, see src/data/avatarParts.js),
// and the accessory layers to put over a photo. The photo view maps the drawn eyes onto
// the eyes found in the photo, so hats, glasses and masks follow the real face.
import { accessoryLayers as drawnLayers } from '../lib/avatarLook'

export const FACE_ANCHORS = {
  viewBox: 100,
  leftEye: [41, 44], // as seen in the picture (image left)
  rightEye: [59, 44],
  noseTip: [50, 50],
  chin: [50, 68],
  forehead: [50, 22],
}

// { face: SVG that follows the face (accessory + hat), corner: SVG that stays put (pet) }.
// The drawn avatar code builds the layers, so new hats/accessories and their colors work here too.
// The cape (drawn behind the body) is left out: it belongs to the drawn body, not to a photo.
export function accessoryLayers(value) {
  const { face, pet } = drawnLayers(value)
  return { face, corner: pet }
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

// The matrix for a stored photo record (landmarks in 0..1); no landmarks = no change.
export function photoMatrix(landmarks) {
  if (!landmarks?.leftEye || !landmarks?.rightEye) return [1, 0, 0, 1, 0, 0]
  const k = FACE_ANCHORS.viewBox
  return fitMatrix(FACE_ANCHORS.leftEye, FACE_ANCHORS.rightEye, [landmarks.leftEye[0] * k, landmarks.leftEye[1] * k], [landmarks.rightEye[0] * k, landmarks.rightEye[1] * k])
}

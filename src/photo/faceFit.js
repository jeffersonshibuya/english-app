// Finds the face in a picture (on this device) and makes the square photo used by the avatar.
// MediaPipe Face Landmarker (Google, Apache-2.0) runs in the browser: the picture never leaves
// the device. Only the program (WASM) and the model are downloaded, once, then cached.
// Loaded only when a player opens "Usar minha foto", so the game itself stays small.
const VERSION = '1.5.0'
const WASM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${VERSION}/wasm`
const MODEL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'
const SIZE = 320 // stored photo: SIZE x SIZE JPEG

// Face mesh points we use (as seen in the picture: "left" = image left)
const P = { lOuter: 33, lInner: 133, rInner: 362, rOuter: 263, nose: 1, chin: 152, forehead: 10, edgeL: 234, edgeR: 454 }

let loading = null
export function loadLandmarker() {
  loading ??= (async () => {
    const { FilesetResolver, FaceLandmarker } = await import('@mediapipe/tasks-vision')
    const files = await FilesetResolver.forVisionTasks(WASM)
    const make = (delegate) => FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'IMAGE', numFaces: 2 })
    try {
      return await make('GPU')
    } catch {
      return await make('CPU')
    }
  })().catch((e) => {
    loading = null // let the next try download again
    throw e
  })
  return loading
}

// Error codes with the message shown to the child.
export const FIT_ERRORS = {
  load: 'Não deu para preparar a câmera mágica agora. Confira a internet e tente de novo.',
  noface: 'Não achei um rosto na foto. Tente de novo, de frente e com boa luz. 🙂',
  many: 'Achei mais de um rosto! Tire uma foto só sua. 🙂',
}

const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

// Face points (pixels of the source) -> the square crop and its points in 0..1.
export function cropFor(pts) {
  const lEye = mid(pts.lOuter, pts.lInner)
  const rEye = mid(pts.rInner, pts.rOuter)
  const m = mid(lEye, rEye)
  const eyeDist = Math.hypot(rEye[0] - lEye[0], rEye[1] - lEye[1])
  // eyes take about 18% of the width (as in the drawn avatar) and sit a bit below the middle,
  // so the whole head and a hat on top fit inside the circle
  const side = eyeDist / 0.18
  const x0 = m[0] - 0.5 * side
  const y0 = m[1] - 0.52 * side
  const n = ([x, y]) => [(x - x0) / side, (y - y0) / side]
  return {
    x0,
    y0,
    side,
    landmarks: {
      leftEye: n(lEye),
      rightEye: n(rEye),
      noseTip: n(pts.nose),
      chin: n(pts.chin),
      forehead: n(pts.forehead),
      faceWidth: Math.hypot(pts.edgeR[0] - pts.edgeL[0], pts.edgeR[1] - pts.edgeL[1]) / side,
    },
  }
}

// source: <img>, <canvas> or <video> frame already drawn on a canvas.
// Returns { image, landmarks } or throws Error('noface' | 'many' | 'load').
export async function fitPhoto(source) {
  let lm
  try {
    lm = await loadLandmarker()
  } catch {
    throw new Error('load')
  }
  const w = source.naturalWidth || source.videoWidth || source.width
  const h = source.naturalHeight || source.videoHeight || source.height
  const faces = lm.detect(source).faceLandmarks ?? []
  if (!faces.length) throw new Error('noface')
  if (faces.length > 1) throw new Error('many')
  const f = faces[0]
  const pts = Object.fromEntries(Object.entries(P).map(([k, i]) => [k, [f[i].x * w, f[i].y * h]]))
  const { x0, y0, side, landmarks } = cropFor(pts)
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#e9e2ff'
  ctx.fillRect(0, 0, SIZE, SIZE)
  ctx.drawImage(source, x0, y0, side, side, 0, 0, SIZE, SIZE)
  return { image: c.toDataURL('image/jpeg', 0.85), landmarks }
}

// Draws the app icons (an owl on the game's purple-pink gradient) as PNG files,
// with no extra packages: pixels are computed here and saved with Node's zlib.
//   node scripts/make-icons.mjs   -> public/icons/*.png
import { writeFileSync, mkdirSync } from 'node:fs'
import { deflateSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons')
mkdirSync(out, { recursive: true })

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc32 = (buf) => {
  let c = 0xffffffff
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const td = Buffer.concat([Buffer.from(type), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(td))
  return Buffer.concat([len, td, crc])
}
function png(size, pixel) {
  const raw = Buffer.alloc((size * 4 + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel(x / size, y / size)
      const i = y * (size * 4 + 1) + 1 + x * 4
      raw[i] = r
      raw[i + 1] = g
      raw[i + 2] = b
      raw[i + 3] = 255
    }
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8
  ihdr[9] = 6
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const BG = [hex('#6a5cff'), hex('#a26bff'), hex('#ff8fb1')]
const bg = (x, y) => {
  const t = Math.min(1, Math.max(0, (x * 0.35 + y * 0.9) / 1.25))
  return t < 0.5 ? mix(BG[0], BG[1], t * 2) : mix(BG[1], BG[2], (t - 0.5) * 2)
}
const inEllipse = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1
const inTri = (x, y, [ax, ay], [bx, by], [cx, cy]) => {
  const s = (px, py, qx, qy, rx, ry) => (px - rx) * (qy - ry) - (qx - rx) * (py - ry)
  const d1 = s(x, y, ax, ay, bx, by), d2 = s(x, y, bx, by, cx, cy), d3 = s(x, y, cx, cy, ax, ay)
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))
}

// The owl, drawn in a 0..1 box and scaled by `k` around the center.
function owl(k) {
  const BROWN = hex('#7b4a2a'), WING = hex('#5d3620'), BELLY = hex('#f3c48d'), WHITE = [255, 255, 255], DARK = hex('#2b2350'), BEAK = hex('#ff9f1c'), FEET = hex('#ffb300'), SHADOW = hex('#4c2fb0')
  return (X, Y) => {
    const x = (X - 0.5) / k + 0.5, y = (Y - 0.5) / k + 0.5
    if (inEllipse(x, y, 0.5, 0.9, 0.3, 0.05)) return mix(bg(X, Y), SHADOW, 0.35)
    if (inEllipse(x, y, 0.42, 0.86, 0.06, 0.035) || inEllipse(x, y, 0.58, 0.86, 0.06, 0.035)) return FEET
    if (inTri(x, y, [0.25, 0.3], [0.33, 0.1], [0.42, 0.28]) || inTri(x, y, [0.75, 0.3], [0.67, 0.1], [0.58, 0.28])) return BROWN
    if (inEllipse(x, y, 0.24, 0.58, 0.09, 0.2) || inEllipse(x, y, 0.76, 0.58, 0.09, 0.2)) return WING
    if (inEllipse(x, y, 0.5, 0.52, 0.27, 0.34)) {
      for (const cx of [0.4, 0.6]) {
        const d = Math.hypot(x - cx, y - 0.4)
        if (d < 0.045) return d < 0.016 && x > cx - 0.01 && y < 0.395 ? WHITE : DARK
        if (d < 0.1) return WHITE
        if (d < 0.115) return hex('#ffcf73')
      }
      if (inTri(x, y, [0.46, 0.47], [0.54, 0.47], [0.5, 0.56])) return BEAK
      if (inEllipse(x, y, 0.5, 0.68, 0.17, 0.17)) {
        const row = Math.floor((y - 0.6) / 0.06), col = (x - 0.5) / 0.06 + (row % 2) * 0.5
        const fy = ((y - 0.6) / 0.06) % 1, fx = ((col % 1) + 1) % 1
        if (y > 0.6 && fy > 0.55 && fy < 0.75 && Math.abs(fx - 0.5) < 0.3) return hex('#d99a5b')
        return BELLY
      }
      return BROWN
    }
    return bg(X, Y)
  }
}

for (const [name, size, k] of [['icon-512.png', 512, 0.82], ['icon-192.png', 192, 0.82], ['apple-touch-icon.png', 180, 0.8], ['maskable-512.png', 512, 0.62]]) {
  writeFileSync(path.join(out, name), png(size, owl(k)))
  console.log('icons/' + name)
}

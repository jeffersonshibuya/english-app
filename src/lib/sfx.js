// Tiny sound effects made with Web Audio, so no sound files are needed.
let ctx = null
let muted = false
export const setMuted = (m) => (muted = m)
const ac = () => (ctx ??= new (window.AudioContext || window.webkitAudioContext)())

function tone(freq, start, dur, type = 'sine', gain = 0.15) {
  if (muted) return
  const c = ac()
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0, c.currentTime + start)
  g.gain.linearRampToValueAtTime(gain, c.currentTime + start + 0.02)
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur)
  o.connect(g).connect(c.destination)
  o.start(c.currentTime + start)
  o.stop(c.currentTime + start + dur + 0.05)
}

export const sfx = {
  tap: () => tone(660, 0, 0.08, 'triangle', 0.08),
  correct: () => {
    tone(523, 0, 0.15)
    tone(659, 0.1, 0.15)
    tone(784, 0.2, 0.3)
  },
  wrong: () => {
    tone(220, 0, 0.18, 'square', 0.06)
    tone(180, 0.15, 0.25, 'square', 0.06)
  },
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, 'triangle', 0.12)),
}

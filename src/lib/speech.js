// Pronunciation.
// 1) If MP3 files exist in public/audio (linked by `npm run audio`), play them.
// 2) Otherwise fall back to the browser's built-in voice (Web Speech API).
let voice = null
let manifest = null // text -> file name
let current = null

// Speed of the English voice, set by the level (difficulty.audioRate, ~0.85 to 1).
// It is a Web Speech rate (0.9 was the old fixed value); recorded MP3s play at their own speed
// at 0.9, so they get rate / 0.9 (a little slower in level 1, a little faster from level 3).
// The 🐢 button is always clearly slower than the chosen speed.
let rate = 0.9
export function setSpeechRate(r) {
  if (Number.isFinite(r) && r > 0) rate = Math.min(1.3, Math.max(0.5, r))
}
const slowRate = () => Math.max(0.45, rate * 0.62)
const fileRate = (slow) => (slow ? Math.max(0.6, (rate / 0.9) * 0.72) : rate / 0.9)

// Free neural voices: Microsoft Edge ships "Natural" voices (Jenny, Aria...) at no cost.
const PREFERRED = [
  /Microsoft (Jenny|Aria).*Natural/i,
  /Microsoft .*Natural/i,
  /Natural/i,
  /Google US English/i,
  /Samantha/i,
  /Microsoft Zira/i,
]

function chooseVoice() {
  const voices = window.speechSynthesis?.getVoices?.() ?? []
  const en = voices.filter((v) => /^en[-_]US/i.test(v.lang))
  const pool = en.length ? en : voices.filter((v) => /^en/i.test(v.lang))
  for (const re of PREFERRED) {
    const found = pool.find((v) => re.test(v.name))
    if (found) return found
  }
  return pool[0] ?? null
}

if (typeof window !== 'undefined') {
  if (window.speechSynthesis) {
    voice = chooseVoice()
    window.speechSynthesis.onvoiceschanged = () => (voice = chooseVoice())
  }
  fetch('./audio/manifest.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((m) => (manifest = m?.files ?? null))
    .catch(() => {})
}

export const hasRecordedAudio = () => !!manifest

function speakBrowser(text, slow) {
  const synth = window.speechSynthesis
  if (!synth) return
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  if (voice) u.voice = voice
  u.rate = slow ? slowRate() : rate
  u.pitch = 1.05
  synth.speak(u)
}

export function speak(text, { slow = false } = {}) {
  if (typeof window === 'undefined') return
  const file = manifest?.[text]
  if (!file) return speakBrowser(text, slow)
  try {
    current?.pause()
    const a = new Audio(`./audio/${file}`)
    a.preservesPitch = true
    a.playbackRate = fileRate(slow)
    current = a
    a.play().catch(() => speakBrowser(text, slow))
  } catch {
    speakBrowser(text, slow)
  }
}

// A second voice for dialogues (prefers a male voice, so the two speakers sound different).
const SECOND = [/Microsoft (Guy|Andrew|Christopher|Eric|Davis|Brian).*Natural/i, /Microsoft .*(Guy|Andrew|Christopher|Eric|Davis|Brian)/i, /Google UK English Male/i, /(Alex|Daniel|Fred|Tom|David|Mark)/i]
function secondVoice() {
  const voices = window.speechSynthesis?.getVoices?.() ?? []
  const pool = voices.filter((v) => /^en/i.test(v.lang) && v !== voice)
  for (const re of SECOND) {
    const found = pool.find((v) => re.test(v.name))
    if (found) return found
  }
  return null
}

// Read a dialogue line by line with two voices. onLine(i) is called as each line starts,
// onEnd() after the last one. Returns a function that stops the playback.
export function speakDialogue(lines, { onLine, onEnd, slow = false } = {}) {
  const synth = typeof window !== 'undefined' ? window.speechSynthesis : null
  if (!synth) {
    onEnd?.()
    return () => {}
  }
  synth.cancel()
  current?.pause()
  const other = secondVoice()
  let stopped = false
  const say = (i) => {
    if (stopped) return
    if (i >= lines.length) return onEnd?.()
    const line = lines[i]
    const u = new SpeechSynthesisUtterance(line.en)
    u.lang = 'en-US'
    const b = line.voice === 'b'
    if (b && other) u.voice = other
    else if (voice) u.voice = voice
    // same voice for both? change the pitch so the speakers still sound different
    u.pitch = b ? (other ? 1 : 0.7) : 1.15
    u.rate = slow ? slowRate() * 1.1 : rate * 0.98 // dialogues: a bit slower, it's a lot to follow
    u.onstart = () => !stopped && onLine?.(i)
    u.onend = () => setTimeout(() => say(i + 1), 350)
    u.onerror = () => setTimeout(() => say(i + 1), 50)
    synth.speak(u)
  }
  say(0)
  return () => {
    stopped = true
    synth.cancel()
  }
}

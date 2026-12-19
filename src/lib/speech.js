// Pronunciation.
// 1) If MP3 files exist in public/audio (linked by `npm run audio`), play them.
// 2) Otherwise fall back to the browser's built-in voice (Web Speech API).
let voice = null
let manifest = null // text -> file name
let current = null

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
  u.rate = slow ? 0.55 : 0.9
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
    a.playbackRate = slow ? 0.7 : 1
    current = a
    a.play().catch(() => speakBrowser(text, slow))
  } catch {
    speakBrowser(text, slow)
  }
}

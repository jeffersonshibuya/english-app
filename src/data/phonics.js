// Letter sounds (phonics): groups of letters that make one sound.
// Knowing them helps to write words the child has never seen.
const W = (en, emoji, pat) => ({ en, emoji, pat })
export const PATTERNS = {
  sh: { tip: 'sh = "x" de xícara', words: [W('ship', '🚢', 'sh'), W('fish', '🐟', 'sh'), W('shoe', '👞', 'sh'), W('sheep', '🐑', 'sh'), W('shell', '🐚', 'sh')] },
  ch: { tip: 'ch = "tch" de tchau', words: [W('chair', '🪑', 'ch'), W('cheese', '🧀', 'ch'), W('chicken', '🐔', 'ch'), W('cherry', '🍒', 'ch'), W('lunch', '🥪', 'ch')] },
  th: { tip: 'th = língua entre os dentes', words: [W('three', '3️⃣', 'th'), W('bath', '🛁', 'th'), W('teeth', '🦷', 'th'), W('mouth', '👄', 'th'), W('thumb', '👍', 'th')] },
  ee: { tip: 'ee = "i" longo', words: [W('tree', '🌳', 'ee'), W('bee', '🐝', 'ee'), W('feet', '🦶', 'ee'), W('green', '🟢', 'ee'), W('sleep', '😴', 'ee')] },
  oo: { tip: 'oo = "u" longo', words: [W('moon', '🌙', 'oo'), W('book', '📖', 'oo'), W('zoo', '🦓', 'oo'), W('food', '🍲', 'oo'), W('spoon', '🥄', 'oo')] },
  ck: { tip: 'ck = "k"', words: [W('duck', '🦆', 'ck'), W('clock', '⏰', 'ck'), W('sock', '🧦', 'ck'), W('truck', '🚚', 'ck'), W('rock', '🪨', 'ck')] },
  ng: { tip: 'ng = som pelo nariz', words: [W('king', '🤴', 'ng'), W('ring', '💍', 'ng'), W('sing', '🎤', 'ng'), W('swing', '🛝', 'ng'), W('wing', '🪽', 'ng')] },
}
export const ALL_PHONICS = Object.values(PATTERNS).flatMap((p) => p.words)

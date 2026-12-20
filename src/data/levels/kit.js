// Building blocks for level content. Every level (src/data/levels/lN/) writes its content with
// these helpers, so all levels have the same shapes and the games can play any of them.
// Plain data only (no JSX): these files are also read by Node scripts (audio, content check).
// The full guide for writing a level is CONTENT-GUIDE.md, next to this file.

// A word: English, Portuguese hint, one emoji picture. extra: { anim, prop } for action verbs
// (anim is one of VERB_ANIMS; it makes the word playable in the "verb" challenge).
export const w = (en, pt, emoji, extra = {}) => ({ en, pt, emoji, ...extra })

// A sentence to build or to write (dictation). Words split on spaces; keep punctuation out,
// except a final "?" glued to the last word when it is a question ("Can you dance?").
export const s = (text, pt, emoji, anim = 'bounce', prop) => ({ words: text.split(' '), pt, emoji, anim, prop })

// A grammar gap: text uses ___ for the blank; answer is the right word; options include it (3 or 4).
export const g = (text, answer, options, pt, emoji) => ({ text, answer, options, pt, emoji })

// "Montar frases" ladder (grammar steps): B = a sentence to put in order, C = pick the right form.
// The final . or ? is not a tile: it is shown at the end of the line.
export const B = (sentence, pt, emoji) => {
  const end = /[.?!]$/.exec(sentence)?.[0] ?? ''
  return { words: sentence.slice(0, sentence.length - end.length).split(' '), end, pt, emoji }
}
export const C = (text, answer, options, pt, emoji) => ({ text, answer, options, pt, emoji })

// Stories: panels (emoji scene + English line + Portuguese help), then listening questions.
export const P = (emoji, en, pt) => ({ emoji, en, pt })
export const Q = (q, pt, answer, options) => ({ q, pt, answer, options })
export const O = (en, emoji) => ({ en, emoji })

// Dialogue speakers. voice 'a' = first voice (usually female), 'b' = second voice (usually male).
export const SPEAKERS = {
  mom: { name: 'Mom', emoji: '👩', voice: 'a' },
  dad: { name: 'Dad', emoji: '👨', voice: 'b' },
  ben: { name: 'Ben', emoji: '👦', voice: 'b' },
  lily: { name: 'Lily', emoji: '👧', voice: 'a' },
  teacher: { name: 'Teacher', emoji: '👩‍🏫', voice: 'a' },
  clerk: { name: 'Clerk', emoji: '🧑‍💼', voice: 'b' },
  waiter: { name: 'Waiter', emoji: '🤵', voice: 'b' },
  doctor: { name: 'Doctor', emoji: '👨‍⚕️', voice: 'b' },
  nurse: { name: 'Nurse', emoji: '👩‍⚕️', voice: 'a' },
  grandma: { name: 'Grandma', emoji: '👵', voice: 'a' },
  grandpa: { name: 'Grandpa', emoji: '👴', voice: 'b' },
  coach: { name: 'Coach', emoji: '🧑‍🏫', voice: 'b' },
  pilot: { name: 'Pilot', emoji: '🧑‍✈️', voice: 'b' },
  guide: { name: 'Guide', emoji: '🧑‍💼', voice: 'a' },
  farmer: { name: 'Farmer', emoji: '🧑‍🌾', voice: 'b' },
  friend: { name: 'Sam', emoji: '🧒', voice: 'a' },
}
// Options for "Who said...?" questions.
export const who = (...names) => names.map((n) => ({ en: SPEAKERS[n].name, emoji: SPEAKERS[n].emoji }))
// A dialogue: lines are [speaker 'a' | 'b', English, Portuguese].
export const dialogue = ({ id, title, pt, place, a, b, lines, questions }) => ({
  id, title, pt, place, a: SPEAKERS[a] ?? a, b: SPEAKERS[b] ?? b,
  lines: lines.map(([sp, en, ptl]) => ({ s: sp, en, pt: ptl })),
  questions,
})

// Animations the "verb" challenge and sentence scenes can play (see src/components/VerbScene.jsx).
export const VERB_ANIMS = ['run', 'walk', 'jump', 'swim', 'eat', 'sleep', 'fly', 'dance', 'sing', 'drink', 'read', 'bounce', 'wiggle', 'brush', 'climb']

// Visual themes a place can use (colors of the trail and the landscape, see index.css).
export const THEMES = ['start', 'forest', 'home', 'food', 'school', 'day', 'night', 'weather', 'town']

// Challenge kinds a lesson plan can use (see src/components/Level.jsx):
//   listen     hear the word, pick the picture         tiles      tap letters to spell (single words)
//   type       type the word                           complete   fill the missing letters (single words)
//   fix        fix the misspelled word                 verb       watch the animation, pick the verb (needs anim)
//   gap        pick the missing word (grammar)         sentence   build the sentence with word blocks
//   dictation  hear and type the sentence              memory / wordsearch / crossword   mini games with the lesson words
export const LESSON_KINDS = ['listen', 'tiles', 'type', 'complete', 'fix', 'verb', 'gap', 'sentence', 'dictation', 'memory', 'wordsearch', 'crossword']

// The usual 6 lessons of a place: words 1, words 2, grammar, spelling, sentences, challenge.
// Any lesson can be written by hand instead; this keeps the recipe the same in every level.
//   id: place id, e.g. 'l2-park'. Lesson ids become 'l2-park-1' ... 'l2-park-6' (never change them: they are in the saves).
export function sixLessons({ id, words1, words2, gaps, sentences, review, titles = {}, icons = {}, verbs = false }) {
  const all = [...words1, ...words2]
  const t = { w1: 'Palavras 1', w2: 'Palavras 2', gr: 'Gramática', sp: 'Soletrando', fr: 'Frases', ch: 'Desafio', ...titles }
  const ic = { w1: '📗', w2: '📘', gr: '🧩', sp: '✏️', fr: '💬', ch: '🏆', ...icons }
  // verbs: lesson 1 (words1, with anim) uses the "watch the animation" plan
  const wordPlan = (first) => (first && verbs && words1.some((x) => x.anim)
    ? ['verb', 'listen', 'verb', 'tiles', 'verb', 'complete', 'fix', 'verb']
    : first
    ? ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'tiles', 'fix']
    : ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'])
  return [
    { id: `${id}-1`, title: t.w1, icon: ic.w1, pool: words1, ...(review ? { review } : {}), plan: wordPlan(true) },
    { id: `${id}-2`, title: t.w2, icon: ic.w2, pool: words2, review: words1, plan: wordPlan(false) },
    { id: `${id}-3`, title: t.gr, icon: ic.gr, gaps, pool: all, plan: ['gap', 'gap', 'listen', 'gap', 'gap', 'type', 'gap', 'gap'] },
    { id: `${id}-4`, title: t.sp, icon: ic.sp, pool: all, plan: ['wordsearch', 'type', 'complete', 'fix', 'listen', 'type', 'crossword', 'fix'] },
    { id: `${id}-5`, title: t.fr, icon: ic.fr, sentences, gaps, pool: all, plan: ['sentence', 'dictation', 'gap', 'sentence', 'sentence', 'gap', 'sentence', 'dictation'] },
    { id: `${id}-6`, title: t.ch, icon: ic.ch, sentences, gaps, pool: all, plan: ['listen', 'type', 'gap', 'sentence', 'type', 'gap', 'dictation', 'type', 'gap', 'dictation', 'fix', 'crossword'] },
  ]
}

// A place (world) of a level's journey.
//   place: name in Portuguese shown on the trail; placeEmoji: its picture; title/subtitle: theme (EN / PT).
export const place = ({ id, place: name, placeEmoji, title, subtitle, theme, deco, lessons }) => ({
  id, place: name, placeEmoji, title, subtitle, emoji: placeEmoji, theme, deco: deco ?? [], levels: lessons,
})

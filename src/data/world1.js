// World 1: Animals & Actions
// Each word: en (English), pt (Portuguese hint), emoji (picture)

export const ANIMALS_1 = [
  { en: 'cat', pt: 'gato', emoji: '🐱' },
  { en: 'dog', pt: 'cachorro', emoji: '🐶' },
  { en: 'bird', pt: 'pássaro', emoji: '🐦' },
  { en: 'fish', pt: 'peixe', emoji: '🐟' },
  { en: 'horse', pt: 'cavalo', emoji: '🐴' },
  { en: 'rabbit', pt: 'coelho', emoji: '🐰' },
]

export const ANIMALS_2 = [
  { en: 'lion', pt: 'leão', emoji: '🦁' },
  { en: 'elephant', pt: 'elefante', emoji: '🐘' },
  { en: 'monkey', pt: 'macaco', emoji: '🐵' },
  { en: 'frog', pt: 'sapo', emoji: '🐸' },
  { en: 'duck', pt: 'pato', emoji: '🦆' },
  { en: 'cow', pt: 'vaca', emoji: '🐮' },
]

// Verbs: each has an emoji actor and an animation name (see VerbScene)
export const VERBS_1 = [
  { en: 'run', pt: 'correr', emoji: '🏃', anim: 'run' },
  { en: 'jump', pt: 'pular', emoji: '🦘', anim: 'jump' },
  { en: 'swim', pt: 'nadar', emoji: '🏊', anim: 'swim' },
  { en: 'eat', pt: 'comer', emoji: '😋', anim: 'eat', prop: '🍎' },
  { en: 'sleep', pt: 'dormir', emoji: '😴', anim: 'sleep', prop: '💤' },
  { en: 'fly', pt: 'voar', emoji: '🦅', anim: 'fly' },
]

export const VERBS_2 = [
  { en: 'walk', pt: 'andar', emoji: '🚶', anim: 'walk' },
  { en: 'dance', pt: 'dançar', emoji: '💃', anim: 'dance' },
  { en: 'sing', pt: 'cantar', emoji: '🎤', anim: 'sing', prop: '🎵' },
  { en: 'drink', pt: 'beber', emoji: '🥤', anim: 'drink' },
  { en: 'read', pt: 'ler', emoji: '📖', anim: 'read', prop: '🤓' },
  { en: 'climb', pt: 'escalar', emoji: '🧗', anim: 'climb' },
]

// Sentences: words in order, a scene (actor emoji + animation) and a Portuguese hint
export const SENTENCES = [
  { words: ['The', 'cat', 'is', 'sleeping'], pt: 'O gato está dormindo', emoji: '🐱', anim: 'sleep', prop: '💤' },
  { words: ['The', 'dog', 'is', 'running'], pt: 'O cachorro está correndo', emoji: '🐶', anim: 'run' },
  { words: ['The', 'bird', 'is', 'flying'], pt: 'O pássaro está voando', emoji: '🐦', anim: 'fly' },
  { words: ['The', 'fish', 'is', 'swimming'], pt: 'O peixe está nadando', emoji: '🐟', anim: 'swim' },
  { words: ['The', 'monkey', 'is', 'eating'], pt: 'O macaco está comendo', emoji: '🐵', anim: 'eat', prop: '🍌' },
  { words: ['The', 'frog', 'can', 'jump'], pt: 'O sapo sabe pular', emoji: '🐸', anim: 'jump' },
  { words: ['I', 'can', 'swim'], pt: 'Eu sei nadar', emoji: '🏊', anim: 'swim' },
  { words: ['Can', 'you', 'dance?'], pt: 'Você sabe dançar?', emoji: '💃', anim: 'dance' },
  { words: ['The', 'duck', 'is', 'walking'], pt: 'O pato está andando', emoji: '🦆', anim: 'walk' },
  { words: ['The', 'lion', 'is', 'sleeping'], pt: 'O leão está dormindo', emoji: '🦁', anim: 'sleep', prop: '💤' },
]

// Challenge kinds:
//  listen   - hear the word, pick the picture (listening)
//  tiles    - see the picture, tap letters to spell it (writing, easy)
//  type     - see the picture, type the word (writing, harder)
//  verb     - watch the animation, pick the verb
//  sentence - watch the scene, build the sentence with word blocks
export const WORLD1 = {
  id: 'w1',
  title: 'Animals & Actions',
  subtitle: 'Animais e Ações',
  emoji: '🌳',
  levels: [
    { id: 'w1l1', title: 'Animais 1', icon: '🐱', pool: ANIMALS_1, plan: ['listen', 'listen', 'tiles', 'memory', 'complete', 'listen', 'fix', 'tiles'] },
    { id: 'w1l2', title: 'Animais 2', icon: '🦁', pool: ANIMALS_2, review: ANIMALS_1, plan: ['listen', 'tiles', 'listen', 'complete', 'memory', 'tiles', 'type', 'fix'] },
    { id: 'w1l3', title: 'Ações 1', icon: '🏃', pool: VERBS_1, plan: ['verb', 'listen', 'verb', 'tiles', 'verb', 'listen', 'complete', 'verb'] },
    { id: 'w1l4', title: 'Ações 2', icon: '💃', pool: VERBS_2, review: VERBS_1, plan: ['verb', 'listen', 'verb', 'tiles', 'verb', 'complete', 'fix', 'verb'] },
    { id: 'w1l5', title: 'Soletrando', icon: '✏️', pool: [...ANIMALS_1, ...ANIMALS_2, ...VERBS_1, ...VERBS_2], plan: ['wordsearch', 'type', 'complete', 'fix', 'listen', 'type', 'crossword', 'fix'] },
    { id: 'w1l6', title: 'Frases', icon: '💬', sentences: SENTENCES, pool: [...VERBS_1, ...VERBS_2], plan: ['sentence', 'dictation', 'verb', 'sentence', 'sentence', 'listen', 'sentence', 'dictation'] },
  ],
}


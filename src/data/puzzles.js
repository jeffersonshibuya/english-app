// One 3x3 puzzle per world. The picture is a drawn scene (SVG, 300x300).
// Pieces come from stars: each star in the world = 1 piece (9 pieces), plus bonus pieces from the daily mission.
export const PIECES = 9

export const PUZZLES = {
  w0: {
    title: 'Olá, Cidade!',
    sky: ['#b39ddb', '#ede7f6'], ground: ['#80cbc4', '#00897b'], horizon: 185,
    items: [['🌟', 250, 50, 44], ['🎈', 60, 70, 50], ['🎈', 95, 100, 40], ['🏠', 150, 150, 90], ['👋', 70, 250, 60], ['🧑‍🤝‍🧑', 200, 250, 70], ['🌼', 280, 285, 32], ['🎵', 250, 120, 36]],
  },
  w1: {
    title: 'A Floresta dos Animais',
    sky: ['#4fc3f7', '#b3e5fc'], ground: ['#66bb6a', '#2e7d32'], horizon: 170,
    items: [['☀️', 250, 55, 60], ['☁️', 70, 50, 50], ['🌳', 40, 170, 90], ['🌴', 265, 175, 80], ['🦁', 95, 235, 70], ['🐘', 210, 235, 80], ['🐒', 40, 110, 46], ['🦜', 170, 95, 46], ['🐸', 150, 285, 34], ['🌻', 270, 280, 36]],
  },
  w2: {
    title: 'A Casa da Família',
    sky: ['#ffab91', '#ffe0b2'], ground: ['#a5d6a7', '#558b2f'], horizon: 190,
    items: [['🌤️', 60, 50, 54], ['🏡', 150, 140, 120], ['🌳', 265, 150, 70], ['👨‍👩‍👧‍👦', 120, 255, 70], ['🐕', 235, 260, 50], ['🌷', 30, 270, 34], ['🌷', 60, 285, 30], ['🎈', 250, 60, 44]],
  },
  w3: {
    title: 'O Piquenique Colorido',
    sky: ['#f8bbd0', '#fff9c4'], ground: ['#81c784', '#388e3c'], horizon: 160,
    items: [['🌈', 150, 70, 110], ['🧺', 150, 215, 80], ['🍉', 55, 245, 54], ['🍰', 245, 240, 50], ['🍓', 95, 285, 32], ['🍕', 210, 285, 36], ['🦋', 50, 120, 36], ['🍎', 270, 175, 34], ['🧃', 30, 180, 34]],
  },
  w4: {
    title: 'A Escola Divertida',
    sky: ['#90caf9', '#e3f2fd'], ground: ['#ffe082', '#ffb300'], horizon: 200,
    items: [['🏫', 150, 130, 120], ['🚌', 60, 240, 70], ['🎒', 235, 245, 56], ['✏️', 150, 270, 40], ['📚', 280, 280, 34], ['⭐', 40, 50, 36], ['⭐', 260, 40, 30], ['🔢', 255, 115, 40]],
  },
  w5: {
    title: 'Um Dia Perfeito',
    sky: ['#ffcc80', '#fff3e0'], ground: ['#ce93d8', '#7b1fa2'], horizon: 180,
    items: [['🌅', 150, 120, 110], ['🚲', 70, 245, 64], ['⚽', 160, 260, 44], ['🪁', 250, 70, 50], ['🥣', 245, 250, 50], ['⏰', 45, 60, 40], ['🌈', 260, 175, 40]],
  },
  w6: {
    title: 'A Noite das Estrelas',
    sky: ['#1a237e', '#3949ab'], ground: ['#26a69a', '#004d40'], horizon: 210,
    items: [['🌙', 230, 70, 70], ['🚀', 80, 110, 70], ['🪐', 170, 150, 50], ['⭐', 40, 40, 30], ['✨', 140, 50, 34], ['⭐', 280, 150, 26], ['🦉', 60, 255, 60], ['🏕️', 200, 255, 74]],
  },
  w7: {
    title: 'O Dia de Chuva e Sol',
    sky: ['#81d4fa', '#e1f5fe'], ground: ['#aed581', '#689f38'], horizon: 180,
    items: [['🌈', 150, 80, 110], ['☀️', 255, 50, 54], ['🌧️', 60, 60, 54], ['☂️', 80, 220, 70], ['🧥', 210, 230, 60], ['🧢', 260, 270, 40], ['👟', 140, 280, 40], ['🪁', 240, 140, 44]],
  },
  w8: {
    title: 'Um Passeio pela Cidade',
    sky: ['#ffe0b2', '#fff8e1'], ground: ['#b0bec5', '#546e7a'], horizon: 190,
    items: [['🏥', 60, 140, 70], ['🏪', 150, 140, 80], ['🏛️', 245, 140, 70], ['🚗', 80, 250, 56], ['🚌', 210, 255, 60], ['🌳', 285, 210, 44], ['🚦', 20, 210, 40], ['☁️', 110, 50, 50], ['🐕', 150, 290, 34]],
  },
}

// Places of the newer levels have no hand-drawn scene: one is made from the place itself
// (sky and ground by its theme, its picture in the middle, its decorations and words around).
const THEME_COLORS = {
  start: [['#b39ddb', '#ede7f6'], ['#80cbc4', '#00897b']], forest: [['#4fc3f7', '#b3e5fc'], ['#66bb6a', '#2e7d32']],
  home: [['#ffab91', '#ffe0b2'], ['#a5d6a7', '#558b2f']], food: [['#f8bbd0', '#fff9c4'], ['#81c784', '#388e3c']],
  school: [['#90caf9', '#e3f2fd'], ['#ffe082', '#ffb300']], day: [['#ffcc80', '#fff3e0'], ['#ce93d8', '#7b1fa2']],
  night: [['#1a237e', '#3949ab'], ['#26a69a', '#004d40']], weather: [['#81d4fa', '#e1f5fe'], ['#aed581', '#689f38']],
  town: [['#ffe0b2', '#fff8e1'], ['#b0bec5', '#546e7a']],
}
const SPOTS = [[60, 60, 46], [245, 55, 44], [45, 240, 56], [250, 245, 56], [150, 270, 40], [100, 120, 36], [215, 120, 36]]
const cache = {}
export function puzzleFor(world) {
  if (PUZZLES[world.id]) return PUZZLES[world.id]
  if (cache[world.id]) return cache[world.id]
  const [sky, ground] = THEME_COLORS[world.theme] ?? THEME_COLORS.start
  const emojis = [...(world.deco ?? []), ...world.levels[0].pool.map((w) => w.emoji)].filter((e, i, a) => a.indexOf(e) === i)
  const items = [[world.placeEmoji, 150, 160, 110], ...SPOTS.map(([x, y, size], i) => [emojis[i % emojis.length], x, y, size])]
  return (cache[world.id] = { title: world.place, sky, ground, horizon: 180, items })
}

export const worldStars = (profile, world) => world.levels.reduce((n, l) => n + (profile.stars[l.id] ?? 0), 0)

export function puzzleState(profile, world) {
  const p = profile.puzzles?.[world.id] ?? { placed: [], bonus: 0 }
  const earned = Math.min(PIECES, worldStars(profile, world) + (p.bonus ?? 0))
  return { placed: p.placed ?? [], bonus: p.bonus ?? 0, earned, done: (p.placed ?? []).length >= PIECES }
}

// The 9 words of a world's puzzle: each piece carries an English word,
// each place on the board shows its picture. Same words every time for a world.
export function puzzleWords(world) {
  const seen = new Set()
  const all = world.levels
    .flatMap((l) => l.pool)
    .filter((w) => !seen.has(w.emoji) && seen.add(w.emoji))
  return Array.from({ length: PIECES }, (_, i) => all[Math.floor((i * all.length) / PIECES)])
}

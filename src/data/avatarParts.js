// Avatar parts: every item of the "Loja de visual" is one entry here.
//
// Como criar um item novo (how to add a new item):
//   1. Pick the category below (HAIR, TOPS, HATS, ...) and copy an existing entry.
//   2. Give it a new `id` (short, never reused) and a Portuguese `name`.
//   3. Draw it in the 100 x 100 box: the head is a circle at (50, 44) with radius 24,
//      the shoulders start at y = 72. `back` is drawn behind the head, `front` on top.
//      Each one is a function that receives the colors { skin, skinShade, hair, brow, eye, top, dark, hat, hatDark }
//      and returns SVG text. The eyes are at (41, 44) and (59, 44), the nose at (50, 50), the mouth at (50, 55).
//   4. Optional `unlock`: { stars: 30 } (total stars), { medals: 5 } or { days: 7 } (days played).
//      No `unlock` means free from the start. Nothing is spent: items unlock with progress.
//   5. Colors: add a swatch to a *_COLORS list ({ id, name, color: '#rrggbb' }). Kids with the "Cor livre"
//      unlock can also pick any color; it is saved as '#rrggbb' and checked strictly when read.
// Only our own static SVG goes into the picture; a saved avatar only stores item ids and checked colors.

export const SKINS = [
  { id: 's1', name: 'Clara', color: '#ffe0c7' },
  { id: 's2', name: 'Pêssego', color: '#f5c9a3' },
  { id: 's3', name: 'Dourada', color: '#e0a878' },
  { id: 's4', name: 'Morena', color: '#c68a5c' },
  { id: 's5', name: 'Canela', color: '#9a6440' },
  { id: 's6', name: 'Escura', color: '#6e4429' },
  { id: 's9', name: 'Porcelana', color: '#fff0e4' },
  { id: 's10', name: 'Oliva', color: '#d6a77a' },
  { id: 's11', name: 'Bronze', color: '#b57a4c' },
  { id: 's12', name: 'Ébano', color: '#4e3020' },
  { id: 's7', name: 'Verde ogro', color: '#9ccf6a', unlock: { stars: 40 } },
  { id: 's8', name: 'Azul alien', color: '#8fc4ff', unlock: { stars: 70 } },
  { id: 's13', name: 'Roxo mágico', color: '#c9a7ff', unlock: { stars: 55 } },
  { id: 's14', name: 'Dourado', color: '#ffd86b', unlock: { medals: 9 } },
]

export const HAIR_COLORS = [
  { id: 'h1', name: 'Preto', color: '#2b2118' },
  { id: 'h2', name: 'Castanho', color: '#6b3f1d' },
  { id: 'h3', name: 'Ruivo', color: '#c4521c' },
  { id: 'h4', name: 'Loiro', color: '#f0c24f' },
  { id: 'h5', name: 'Grisalho', color: '#c9c9cf' },
  { id: 'h6', name: 'Rosa', color: '#ff7ab8', unlock: { stars: 15 } },
  { id: 'h7', name: 'Azul', color: '#4f8dff', unlock: { stars: 25 } },
  { id: 'h8', name: 'Verde', color: '#3fcf7a', unlock: { medals: 4 } },
  { id: 'h9', name: 'Roxo', color: '#9b5cff', unlock: { days: 5 } },
  { id: 'h10', name: 'Mel', color: '#b8792f' },
  { id: 'h11', name: 'Platinado', color: '#f3e6c4' },
  { id: 'h12', name: 'Vinho', color: '#7a2340' },
  { id: 'h13', name: 'Laranja', color: '#ff8a3d', unlock: { stars: 12 } },
  { id: 'h14', name: 'Turquesa', color: '#17c3b2', unlock: { stars: 35 } },
]

// Eye color: the iris/pupil of the round eye styles. 'ink' keeps the original dark eyes.
export const EYE_COLORS = [
  { id: 'ink', name: 'Escuro', color: '#2b2350' },
  { id: 'e1', name: 'Castanho', color: '#6b3f1d' },
  { id: 'e2', name: 'Avelã', color: '#8a6a2f' },
  { id: 'e3', name: 'Verde', color: '#2e8b57' },
  { id: 'e4', name: 'Azul', color: '#2f80ed' },
  { id: 'e5', name: 'Cinza', color: '#6b7785' },
  { id: 'e6', name: 'Mel', color: '#c77c00' },
  { id: 'e7', name: 'Violeta', color: '#8e44ff', unlock: { stars: 20 } },
  { id: 'e8', name: 'Rubi', color: '#e0245e', unlock: { medals: 5 } },
  { id: 'e9', name: 'Dourado', color: '#e6a800', unlock: { stars: 40 } },
  { id: 'e10', name: 'Gelo', color: '#58c7f0', unlock: { days: 6 } },
]

export const TOP_COLORS = [
  { id: 'c1', name: 'Roxo', color: '#7c4dff' },
  { id: 'c2', name: 'Azul', color: '#2f80ed' },
  { id: 'c3', name: 'Vermelho', color: '#ef4b5f' },
  { id: 'c4', name: 'Verde', color: '#27ae60' },
  { id: 'c5', name: 'Amarelo', color: '#ffc107' },
  { id: 'c6', name: 'Laranja', color: '#ff8a3d' },
  { id: 'c7', name: 'Rosa', color: '#ff6fae' },
  { id: 'c8', name: 'Cinza', color: '#7b8794' },
  { id: 'c9', name: 'Turquesa', color: '#17c3b2', unlock: { stars: 10 } },
  { id: 'c10', name: 'Preto', color: '#2d2d3a', unlock: { stars: 20 } },
  { id: 'c11', name: 'Lilás', color: '#b39dff' },
  { id: 'c12', name: 'Marinho', color: '#1f3a93' },
  { id: 'c13', name: 'Vinho', color: '#8e2b4a' },
  { id: 'c14', name: 'Bege', color: '#e8d5b5' },
  { id: 'c15', name: 'Branco', color: '#f4f4f8' },
  { id: 'c16', name: 'Lima', color: '#a3e635', unlock: { stars: 15 } },
]

// Hat color: 'auto' follows the clothes color (how hats looked before colors could be chosen).
export const HAT_COLORS = [{ id: 'auto', name: 'Igual à roupa', color: null }, ...TOP_COLORS]

// "Cor livre": any color from the color picker, once unlocked.
export const CUSTOM_COLOR = { id: 'custom', name: 'Cor livre', unlock: { stars: 10 } }

const head = (shape) => (c) => shape(c.skin)

export const FACES = [
  { id: 'round', name: 'Redondo', front: head((s) => `<circle cx="50" cy="44" r="24" fill="${s}"/>`) },
  { id: 'oval', name: 'Oval', front: head((s) => `<ellipse cx="50" cy="45" rx="21" ry="26" fill="${s}"/>`) },
  { id: 'square', name: 'Quadrado', front: head((s) => `<rect x="27" y="21" width="46" height="48" rx="16" fill="${s}"/>`) },
  { id: 'wide', name: 'Gordinho', front: head((s) => `<ellipse cx="50" cy="46" rx="27" ry="23" fill="${s}"/>`) },
]

const D = '#2b2350' // eye/mouth ink
export const EYES = [
  { id: 'dots', name: 'Bolinhas', front: (c) => `<circle cx="41" cy="44" r="3.2" fill="${c.eye}"/><circle cx="59" cy="44" r="3.2" fill="${c.eye}"/>` },
  { id: 'big', name: 'Brilhantes', front: (c) => `<circle cx="41" cy="44" r="5" fill="#fff"/><circle cx="59" cy="44" r="5" fill="#fff"/><circle cx="42" cy="45" r="3.2" fill="${c.eye}"/><circle cx="60" cy="45" r="3.2" fill="${c.eye}"/><circle cx="43" cy="43.5" r="1.1" fill="#fff"/><circle cx="61" cy="43.5" r="1.1" fill="#fff"/>` },
  { id: 'happy', name: 'Felizes', front: () => `<path d="M36 45 q5 -6 10 0 M54 45 q5 -6 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'wink', name: 'Piscadinha', front: (c) => `<circle cx="41" cy="44" r="3.2" fill="${c.eye}"/><path d="M54 45 q5 -5 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'sleepy', name: 'Sonolentos', front: () => `<path d="M36 44 h10 M54 44 h10" stroke="${D}" stroke-width="2.6" stroke-linecap="round"/>` },
  { id: 'iris', name: 'Coloridos', front: (c) => [41, 59].map((x) => `<ellipse cx="${x}" cy="44" rx="4.6" ry="5.2" fill="#fff"/><circle cx="${x}" cy="44.6" r="3.4" fill="${c.eye}"/><circle cx="${x}" cy="44.8" r="1.7" fill="${D}"/><circle cx="${x + 1.3}" cy="43.2" r="1" fill="#fff"/>`).join('') },
  { id: 'sparkle', name: 'Brilho de anime', front: (c) => [41, 59].map((x) => `<ellipse cx="${x}" cy="43.5" rx="5" ry="6.2" fill="${D}"/><ellipse cx="${x}" cy="45" rx="3.6" ry="4.2" fill="${c.eye}"/><circle cx="${x + 1.6}" cy="41.4" r="1.7" fill="#fff"/><circle cx="${x - 1.6}" cy="46.6" r=".9" fill="#fff"/>`).join('') },
  { id: 'lashes', name: 'Cílios', front: (c) => [41, 59].map((x) => `<circle cx="${x}" cy="44.5" r="3.4" fill="${c.eye}"/><circle cx="${x + 1}" cy="43.4" r="1" fill="#fff"/><path d="M${x - 4.6} 41.6 q4.6 -3.4 9.2 0 M${x - 4.4} 41.4 l-1.6 -1.6 M${x + 4.4} 41.4 l1.6 -1.6" stroke="${D}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`).join('') },
  { id: 'star', name: 'Estrelas', unlock: { stars: 30 }, front: () => ['41', '59'].map((x) => `<path transform="translate(${x} 44)" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 0.8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 0.8 L-5 -1.5 L-1.5 -1.5 Z" fill="#ffb300"/>`).join('') },
  { id: 'cool', name: 'Espertos', unlock: { medals: 3 }, front: () => `<path d="M36 46 q5 -4 10 0 M54 46 q5 -4 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M35 39 l10 -2 M65 39 l-10 -2" stroke="${D}" stroke-width="2" stroke-linecap="round"/>` },
  { id: 'heart', name: 'Corações', unlock: { stars: 25 }, front: () => [41, 59].map((x) => `<path transform="translate(${x} 44)" d="M0 4 C-6 0 -5 -5 -2.5 -5 C-1 -5 0 -4 0 -3 C0 -4 1 -5 2.5 -5 C5 -5 6 0 0 4Z" fill="#ef4b5f"/>`).join('') },
]

export const MOUTHS = [
  { id: 'smile', name: 'Sorriso', front: () => `<path d="M43 55 q7 6 14 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'grin', name: 'Sorrisão', front: () => `<path d="M41 53 q9 11 18 0 z" fill="${D}"/><path d="M44 54.5 q6 3 12 0" stroke="#fff" stroke-width="2" fill="none"/>` },
  { id: 'oh', name: 'Uau', front: () => `<ellipse cx="50" cy="56" rx="3.5" ry="4.2" fill="${D}"/>` },
  { id: 'tongue', name: 'Língua', front: () => `<path d="M42 54 q8 7 16 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M47 57 q3 6 6 0 z" fill="#ff6f8f"/>` },
  { id: 'smirk', name: 'De lado', front: () => `<path d="M44 56 q8 2 13 -3" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'laugh', name: 'Gargalhada', unlock: { days: 3 }, front: () => `<path d="M40 52 q10 14 20 0 z" fill="${D}"/><path d="M45 58 q5 4 10 0 z" fill="#ff6f8f"/>` },
  { id: 'teeth', name: 'Dentinhos', front: () => `<path d="M42 53 q8 9 16 0 z" fill="${D}"/><rect x="46.3" y="53" width="3.4" height="3" rx=".6" fill="#fff"/><rect x="50.3" y="53" width="3.4" height="3" rx=".6" fill="#fff"/>` },
  { id: 'cat', name: 'Gatinho', front: () => `<path d="M43 55 q3.5 3 7 0 q3.5 3 7 0" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` },
  { id: 'tiny', name: 'Pequenina', front: () => `<path d="M47 56 q3 2 6 0" stroke="${D}" stroke-width="2.4" fill="none" stroke-linecap="round"/>` },
]

// Expressions (not in the shop): used when the avatar reacts in the game.
export const EXPRESSION_MOUTHS = {
  frown: () => `<path d="M43 58 q7 -6 14 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
}
export const TEAR = `<path d="M37 48 q-2.6 4 0 5.6 q2.6 -1.6 0 -5.6z" fill="#7cc8ff"/>`

// Eyebrows: drawn in a darker shade of the hair color.
const brow = (d, w = 2.2) => (c) => `<path d="${d}" stroke="${c.brow}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`
export const BROWS = [
  { id: 'none', name: 'Sem' },
  { id: 'soft', name: 'Suaves', front: brow('M36 37.5 q5 -3 10 0 M54 37.5 q5 -3 10 0') },
  { id: 'thick', name: 'Grossas', front: brow('M35 37.2 q6 -2.6 11 -0.6 M54 36.6 q5 -2 11 0.6', 3.6) },
  { id: 'arched', name: 'Arqueadas', front: brow('M35 38 q6 -6 11 -1 M54 37 q5 -5 11 1') },
  { id: 'raised', name: 'Surpresas', front: brow('M36 34.5 q5 -3 10 0 M54 34.5 q5 -3 10 0') },
  { id: 'worried', name: 'Preocupadas', front: brow('M36 37 L46 34.2 M54 34.2 L64 37', 2.4) },
  { id: 'angry', name: 'Bravas', front: brow('M36 34.2 L46 37.4 M54 37.4 L64 34.2', 2.6) },
  { id: 'short', name: 'Curtinhas', front: brow('M39 37 h5 M56 37 h5', 3) },
]

// Noses: a soft shade of the skin color.
export const NOSES = [
  { id: 'none', name: 'Sem' },
  { id: 'dot', name: 'Pontinho', front: (c) => `<ellipse cx="50" cy="50" rx="1.7" ry="1.3" fill="${c.skinShade}"/>` },
  { id: 'button', name: 'Botão', front: (c) => `<ellipse cx="50" cy="50" rx="3.2" ry="2.4" fill="${c.skinShade}"/><ellipse cx="49" cy="49.3" rx="1" ry=".7" fill="#ffffff66"/>` },
  { id: 'curve', name: 'Curvinha', front: (c) => `<path d="M50.5 45.5 q2.6 3.6 -0.6 5.6" stroke="${c.skinShade}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` },
  { id: 'triangle', name: 'Triângulo', front: (c) => `<path d="M50 46.8 l2.8 4.4 h-5.6z" fill="${c.skinShade}" stroke="${c.skinShade}" stroke-width="1" stroke-linejoin="round"/>` },
]

// Cheeks: blush, freckles or both.
const blush = (o = 'aa', rx = 4) => `<ellipse cx="36" cy="52" rx="${rx}" ry="2.5" fill="#ff8fa3${o}"/><ellipse cx="64" cy="52" rx="${rx}" ry="2.5" fill="#ff8fa3${o}"/>`
const freckles = [[37, 50], [40, 52], [43, 50], [57, 50], [60, 52], [63, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".95" fill="#b5653a"/>`).join('')
export const CHEEKS = [
  { id: 'none', name: 'Sem' },
  { id: 'blush', name: 'Rosadas', front: () => blush() },
  { id: 'freckles', name: 'Sardas', front: () => freckles },
  { id: 'both', name: 'Rosadas e sardas', front: () => blush('88') + freckles },
  { id: 'rosy', name: 'Bem coradas', front: () => blush('cc', 5) },
  { id: 'stars', name: 'Estrelinhas', unlock: { stars: 16 }, front: () => [36, 64].map((x) => `<path transform="translate(${x} 52) scale(.5)" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 0.8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 0.8 L-5 -1.5 L-1.5 -1.5 Z" fill="#ffb300"/>`).join('') },
]

// Hair: `back` goes behind the head (long hair), `front` over the forehead.
export const HAIR = [
  { id: 'none', name: 'Careca' },
  { id: 'short', name: 'Curtinho', front: (c) => `<path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-6 -10 -24 -11 q-18 1 -24 11z" fill="${c.hair}"/>` },
  { id: 'spiky', name: 'Espetado', front: (c) => `<path d="M26 40 l2 -14 l7 6 l4 -12 l7 8 l5 -12 l5 12 l7 -8 l4 12 l7 -6 l2 14 q-12 -9 -24 -9 q-14 0 -26 9z" fill="${c.hair}"/>` },
  { id: 'curly', name: 'Cacheado', front: (c) => [[30, 30], [38, 23], [48, 20], [58, 21], [67, 27], [72, 36], [27, 39]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c.hair}"/>`).join('') },
  { id: 'long', name: 'Comprido', back: (c) => `<path d="M24 44 q0 -26 26 -26 q26 0 26 26 v30 h-52z" fill="${c.hair}"/>`, front: (c) => `<path d="M26 44 q2 -22 24 -22 q22 0 24 22 q-10 -12 -24 -12 q-14 0 -24 12z" fill="${c.hair}"/>` },
  { id: 'ponytail', name: 'Rabo de cavalo', back: (c) => `<path d="M70 34 q14 4 10 26 q-4 8 -8 2 q4 -14 -6 -22z" fill="${c.hair}"/>`, front: (c) => `<path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-8 -12 -24 -12 q-16 0 -24 12z" fill="${c.hair}"/>` },
  { id: 'bun', name: 'Coque', front: (c) => `<circle cx="50" cy="15" r="9" fill="${c.hair}"/><path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-8 -12 -24 -12 q-16 0 -24 12z" fill="${c.hair}"/>` },
  { id: 'bob', name: 'Chanel', back: (c) => `<path d="M24 46 q0 -28 26 -28 q26 0 26 28 v12 q-6 4 -10 0 v-12 h-32 v12 q-4 4 -10 0z" fill="${c.hair}"/>`, front: (c) => `<path d="M26 40 q4 -20 24 -20 q20 0 24 20 h-48z" fill="${c.hair}"/>` },
  { id: 'afro', name: 'Black power', back: (c) => `<circle cx="50" cy="38" r="31" fill="${c.hair}"/>`, front: (c) => `<path d="M28 38 q4 -14 22 -14 q18 0 22 14 q-10 -6 -22 -6 q-12 0 -22 6z" fill="${c.hair}"/>` },
  { id: 'mohawk', name: 'Moicano', unlock: { stars: 20 }, front: (c) => `<path d="M44 26 l2 -14 l4 6 l4 -6 l2 14 q-6 -2 -12 0z" fill="${c.hair}"/><path d="M44 30 h12 v-6 h-12z" fill="${c.hair}"/>` },
  { id: 'braids', name: 'Tranças', unlock: { medals: 5 }, back: (c) => [24, 70].map((x) => `<path d="M${x} 40 v34" stroke="${c.hair}" stroke-width="7" stroke-linecap="round" stroke-dasharray="5 2"/>`).join(''), front: (c) => `<path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-8 -12 -24 -12 q-16 0 -24 12z" fill="${c.hair}"/><path d="M50 20 v12" stroke="${c.dark}" stroke-width="1.5"/>` },
  { id: 'buzz', name: 'Raspado', front: (c) => `<path d="M26.5 41 q0 -20 23.5 -20 q23.5 0 23.5 20 q-9 -8 -23.5 -8 q-14.5 0 -23.5 8z" fill="${c.hair}" opacity=".8"/>` },
  { id: 'fringe', name: 'Franja', back: (c) => `<path d="M25 46 q0 -27 25 -27 q25 0 25 27 v8 h-50z" fill="${c.hair}"/>`, front: (c) => `<path d="M25.5 43 q0 -24 24.5 -24 q24.5 0 24.5 24 q-2 -4 -4 -5.5 q-3 1.5 -6 0 q-3 1.5 -6 0 q-3 1.5 -6 0 q-3 1.5 -6 0 q-3 1.5 -6 0 q-3 1.5 -6 0 q-2 1.5 -5 5.5z" fill="${c.hair}"/>` },
  { id: 'wavy', name: 'Ondulado', back: (c) => `<path d="M23 44 q0 -27 27 -27 q27 0 27 27 q5 7 0 13 q6 8 -1 17 h-52 q-7 -9 -1 -17 q-5 -6 0 -13z" fill="${c.hair}"/>`, front: (c) => `<path d="M26 44 q0 -23 24 -23 q24 0 24 23 q-6 -9 -15 -12 q-3 6 -11 6 q4 -4 3 -7 q-17 1 -25 13z" fill="${c.hair}"/>` },
  { id: 'curlyLong', name: 'Cachos longos', back: (c) => [[25, 44], [23, 54], [25, 64], [29, 73], [75, 44], [77, 54], [75, 64], [71, 73], [32, 30], [68, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c.hair}"/>`).join(''), front: (c) => [[30, 31], [38, 24], [48, 21], [58, 22], [67, 27], [72, 35], [27, 39]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5" fill="${c.hair}"/>`).join('') },
  { id: 'pigtails', name: 'Marias-chiquinhas', back: (c) => [18, 82].map((x) => `<ellipse cx="${x}" cy="48" rx="8" ry="11" fill="${c.hair}"/><circle cx="${x < 50 ? x + 6 : x - 6}" cy="40" r="2.6" fill="#ff6fae"/>`).join(''), front: (c) => `<path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-8 -12 -24 -12 q-16 0 -24 12z" fill="${c.hair}"/><path d="M50 20 v10" stroke="${c.dark}" stroke-width="1.2"/>` },
  { id: 'afroPuffs', name: 'Puffs', unlock: { stars: 6 }, back: (c) => `<circle cx="27" cy="22" r="13" fill="${c.hair}"/><circle cx="73" cy="22" r="13" fill="${c.hair}"/>`, front: (c) => `<path d="M26 42 q0 -22 24 -22 q24 0 24 22 q-8 -11 -24 -11 q-16 0 -24 11z" fill="${c.hair}"/>` },
  { id: 'quiff', name: 'Topete', unlock: { days: 2 }, front: (c) => `<path d="M26 42 q-1 -22 22 -25 q22 -3 27 14 q1 6 -1 11 q-6 -11 -19 -12 q4 3 3 7 q-13 -7 -32 5z" fill="${c.hair}"/>` },
]

// Tops: drawn under the head, from the neck down.
const torso = (fill, extra = '') => `<path d="M18 100 q0 -26 32 -28 q32 2 32 28z" fill="${fill}"/>${extra}`
export const TOPS = [
  { id: 'tee', name: 'Camiseta', front: (c) => torso(c.top) },
  { id: 'hoodie', name: 'Moletom', front: (c) => torso(c.top, `<path d="M38 74 q12 10 24 0" stroke="${c.dark}" stroke-width="2.5" fill="none"/><path d="M46 80 v10 M54 80 v10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`) },
  { id: 'stripes', name: 'Listrada', front: (c) => torso(c.top, `<clipPath id="tp"><path d="M18 100 q0 -26 32 -28 q32 2 32 28z"/></clipPath><g clip-path="url(#tp)" fill="#ffffffaa"><rect x="0" y="80" width="100" height="5"/><rect x="0" y="91" width="100" height="5"/></g>`) },
  { id: 'jersey', name: 'Camisa de time', front: (c) => torso(c.top, `<text x="50" y="96" font-size="16" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">10</text><path d="M41 73 l9 7 l9 -7" stroke="#fff" stroke-width="2.5" fill="none"/>`) },
  { id: 'dress', name: 'Vestido', front: (c) => `<path d="M30 100 l8 -26 q12 -4 24 0 l8 26z" fill="${c.top}"/><path d="M38 76 q12 6 24 0" stroke="#fff8" stroke-width="2" fill="none"/>` },
  { id: 'overalls', name: 'Macacão', front: (c) => torso('#f4f1fb', `<path d="M32 100 v-18 h36 v18z" fill="${c.top}"/><path d="M36 82 l-2 -10 M64 82 l2 -10" stroke="${c.top}" stroke-width="4"/><circle cx="38" cy="85" r="1.8" fill="#ffd54f"/><circle cx="62" cy="85" r="1.8" fill="#ffd54f"/>`) },
  { id: 'suit', name: 'Terno', unlock: { stars: 35 }, front: (c) => torso(c.top, `<path d="M44 73 l6 22 l6 -22 z" fill="#fff"/><path d="M48 76 l2 14 l2 -14z" fill="#ef4b5f"/>`) },
  { id: 'hero', name: 'Super-herói', unlock: { stars: 50 }, front: (c) => torso(c.top, `<path transform="translate(50 88)" d="M0 -8 L2.4 -2.4 L8 -2.4 L3.5 1.2 L5 7 L0 3.6 L-5 7 L-3.5 1.2 L-8 -2.4 L-2.4 -2.4 Z" fill="#ffd54f"/>`) },
  { id: 'astro', name: 'Astronauta', unlock: { stars: 80 }, front: () => torso('#eef1f7', `<rect x="40" y="82" width="20" height="12" rx="3" fill="#7c8bb0"/><circle cx="45" cy="88" r="2" fill="#ef4b5f"/><circle cx="52" cy="88" r="2" fill="#27ae60"/>`) },
  { id: 'kimono', name: 'Quimono', unlock: { days: 7 }, front: (c) => torso('#fff', `<path d="M38 74 l12 26 M62 74 l-12 26" stroke="${c.top}" stroke-width="5"/><rect x="26" y="90" width="48" height="5" fill="${c.dark}"/>`) },
  { id: 'polo', name: 'Polo', front: (c) => torso(c.top, `<path d="M41 72.5 l9 7.5 l9 -7.5 l-2.5 -1 l-6.5 5 l-6.5 -5z" fill="#fff"/><circle cx="50" cy="84" r="1.2" fill="${c.dark}"/><circle cx="50" cy="89" r="1.2" fill="${c.dark}"/>`) },
  { id: 'tank', name: 'Regata', front: (c) => torso(c.skin, `<path d="M30 100 q-1 -16 6 -27 h4 q3 7 10 7 q7 0 10 -7 h4 q7 11 6 27z" fill="${c.top}"/>`) },
  { id: 'sweater', name: 'Suéter', front: (c) => torso(c.top, `<g clip-path="url(#tp)"><clipPath id="tp"><path d="M18 100 q0 -26 32 -28 q32 2 32 28z"/></clipPath><path d="M16 88 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4 l6 -4" stroke="#ffffffaa" stroke-width="2.4" fill="none"/></g><path d="M40 73 q10 6 20 0" stroke="${c.dark}" stroke-width="3" fill="none"/>`) },
  { id: 'jacket', name: 'Jaqueta', unlock: { stars: 15 }, front: (c) => torso(c.top, `<path d="M50 74 v26" stroke="${c.dark}" stroke-width="1.6"/><path d="M40 72.5 l10 10 M60 72.5 l-10 10" stroke="${c.dark}" stroke-width="3" stroke-linecap="round"/><rect x="30" y="88" width="9" height="6" rx="2" fill="${c.dark}"/><rect x="61" y="88" width="9" height="6" rx="2" fill="${c.dark}"/>`) },
  { id: 'raincoat', name: 'Capa de chuva', unlock: { days: 3 }, front: (c) => torso(c.top, `<path d="M34 74 q16 -10 32 0" stroke="${c.dark}" stroke-width="4" fill="none" stroke-linecap="round"/>${[82, 89, 96].map((y) => `<rect x="47" y="${y - 1.4}" width="6" height="2.8" rx="1.4" fill="#fff"/>`).join('')}`) },
]

export const HATS = [
  { id: 'none', name: 'Nada' },
  { id: 'cap', name: 'Boné', front: (c) => `<path d="M26 32 q0 -16 24 -16 q24 0 24 16z" fill="${c.hat}"/><path d="M50 32 h32 q-4 6 -32 4z" fill="${c.hatDark}"/>` },
  { id: 'beanie', name: 'Gorro', front: (c) => `<path d="M25 34 q0 -22 25 -22 q25 0 25 22z" fill="${c.hat}"/><rect x="24" y="30" width="52" height="7" rx="3" fill="${c.hatDark}"/><circle cx="50" cy="11" r="5" fill="#fff"/>` },
  { id: 'bow', name: 'Laço', front: () => `<path d="M58 20 l-9 -7 v14z M58 20 l9 -7 v14z" fill="#ff6fae"/><circle cx="58" cy="20" r="3" fill="#e0428a"/>` },
  { id: 'phones', name: 'Fones', front: (c) => `<path d="M25 44 q0 -28 25 -28 q25 0 25 28" stroke="${c.hatDark}" stroke-width="4" fill="none"/><rect x="20" y="38" width="9" height="15" rx="4" fill="${c.hat}"/><rect x="71" y="38" width="9" height="15" rx="4" fill="${c.hat}"/>` },
  { id: 'party', name: 'Chapéu de festa', unlock: { stars: 5 }, front: () => `<path d="M38 24 l12 -22 l12 22z" fill="#ffd54f"/><path d="M42 18 l14 -2 M40 22 l18 -2" stroke="#ef4b5f" stroke-width="2"/><circle cx="50" cy="2" r="3" fill="#ef4b5f"/>` },
  { id: 'wizard', name: 'Mago', unlock: { stars: 45 }, front: () => `<path d="M24 28 h52 l-26 -28z" fill="#5b3cc4"/><rect x="22" y="26" width="56" height="6" rx="3" fill="#3d2690"/><circle cx="46" cy="14" r="2" fill="#ffd54f"/><circle cx="55" cy="20" r="1.5" fill="#ffd54f"/>` },
  { id: 'crown', name: 'Coroa', unlock: { stars: 60 }, front: () => `<path d="M32 24 l4 -14 l7 8 l7 -12 l7 12 l7 -8 l4 14z" fill="#ffc107" stroke="#c77c00" stroke-width="1.5"/><circle cx="50" cy="17" r="2.5" fill="#ef4b5f"/>` },
  { id: 'helmet', name: 'Capacete espacial', unlock: { stars: 90 }, front: () => `<circle cx="50" cy="44" r="30" fill="#bfe3ff44" stroke="#eef1f7" stroke-width="5"/><path d="M34 26 q6 -6 14 -6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` },
]

// Accessories: glasses and masks over the face; the cape behind everything.
export const ACCS = [
  { id: 'none', name: 'Nada' },
  { id: 'glasses', name: 'Óculos', front: () => `<circle cx="41" cy="44" r="7" fill="#ffffff33" stroke="${D}" stroke-width="2"/><circle cx="59" cy="44" r="7" fill="#ffffff33" stroke="${D}" stroke-width="2"/><path d="M48 44 h4" stroke="${D}" stroke-width="2"/>` },
  { id: 'freckles', name: 'Sardas', front: () => [[37, 51], [40, 53], [43, 51], [57, 51], [60, 53], [63, 51]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#b5653a"/>`).join('') },
  { id: 'blush', name: 'Bochechas', front: () => `<ellipse cx="36" cy="52" rx="4" ry="2.5" fill="#ff8fa3aa"/><ellipse cx="64" cy="52" rx="4" ry="2.5" fill="#ff8fa3aa"/>` },
  { id: 'shades', name: 'Óculos escuros', unlock: { stars: 12 }, front: () => `<path d="M32 40 h14 q0 9 -7 9 q-7 0 -7 -9z M54 40 h14 q0 9 -7 9 q-7 0 -7 -9z" fill="#1d1d2b"/><path d="M46 41 h8" stroke="#1d1d2b" stroke-width="2"/>` },
  { id: 'mask', name: 'Máscara de herói', unlock: { medals: 6 }, front: (c) => `<path d="M30 40 q20 -8 40 0 q0 10 -8 10 q-6 0 -12 -5 q-6 5 -12 5 q-8 0 -8 -10z" fill="${c.top}"/><circle cx="41" cy="44" r="2.6" fill="#fff"/><circle cx="59" cy="44" r="2.6" fill="#fff"/>` },
  { id: 'cape', name: 'Capa', unlock: { stars: 25 }, back: (c) => `<path d="M26 72 q24 -10 48 0 l12 28 h-72z" fill="${c.top}" opacity=".85"/>` },
  { id: 'medal', name: 'Medalha', unlock: { medals: 8 }, front: () => `<path d="M44 72 l6 10 l6 -10" stroke="#2f80ed" stroke-width="3" fill="none"/><circle cx="50" cy="86" r="5" fill="#ffc107" stroke="#c77c00" stroke-width="1.5"/>` },
]

export const BGS = [
  { id: 'lilac', name: 'Lilás', back: () => `<rect width="100" height="100" fill="#e9e2ff"/>` },
  { id: 'sky', name: 'Céu', back: () => `<rect width="100" height="100" fill="#bfe6ff"/><ellipse cx="22" cy="20" rx="12" ry="5" fill="#fff"/><ellipse cx="80" cy="14" rx="10" ry="4" fill="#fff"/>` },
  { id: 'mint', name: 'Menta', back: () => `<rect width="100" height="100" fill="#c9f7e0"/>` },
  { id: 'sunset', name: 'Pôr do sol', back: () => `<defs><linearGradient id="bgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a8b"/><stop offset="1" stop-color="#ffd36e"/></linearGradient></defs><rect width="100" height="100" fill="url(#bgs)"/>` },
  { id: 'forest', name: 'Floresta', unlock: { stars: 8 }, back: () => `<rect width="100" height="100" fill="#d8f3c4"/><path d="M0 100 l12 -30 l12 30z M76 100 l12 -34 l12 34z" fill="#5fae4f"/>` },
  { id: 'ocean', name: 'Fundo do mar', unlock: { stars: 22 }, back: () => `<rect width="100" height="100" fill="#4fb3e8"/><circle cx="16" cy="30" r="3" fill="#ffffff88"/><circle cx="84" cy="22" r="4" fill="#ffffff88"/><circle cx="88" cy="40" r="2" fill="#ffffff88"/>` },
  { id: 'rainbow', name: 'Arco-íris', unlock: { days: 4 }, back: () => `<rect width="100" height="100" fill="#fff6e0"/>${['#ef4b5f', '#ff8a3d', '#ffc107', '#27ae60', '#2f80ed', '#7c4dff'].map((col, i) => `<path d="M${-6 + i * 5} 100 a${56 - i * 5} ${56 - i * 5} 0 0 1 ${112 - i * 10} 0" stroke="${col}" stroke-width="5" fill="none"/>`).join('')}` },
  { id: 'space', name: 'Espaço', unlock: { stars: 55 }, back: () => `<rect width="100" height="100" fill="#1b1446"/>${[[12, 14], [30, 8], [82, 12], [90, 34], [8, 46], [70, 6], [52, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<circle cx="84" cy="80" r="9" fill="#ff9a8b"/>` },
  { id: 'gold', name: 'Moldura de ouro', unlock: { medals: 10 }, back: () => `<rect width="100" height="100" fill="#fff3c4"/><rect x="3" y="3" width="94" height="94" rx="10" fill="none" stroke="#ffc107" stroke-width="6"/>` },
]

// Pets sit in the bottom-right corner.
export const PETS = [
  { id: 'none', name: 'Nenhum' },
  { id: 'cat', name: 'Gatinho', unlock: { stars: 3 }, front: () => `<g transform="translate(80 86)"><path d="M-9 -6 l3 -8 l4 5z M9 -6 l-3 -8 l-4 5z" fill="#ff9f43"/><circle r="10" fill="#ff9f43"/><circle cx="-3.5" cy="-1" r="1.5" fill="${D}"/><circle cx="3.5" cy="-1" r="1.5" fill="${D}"/><path d="M-2 3 q2 2 4 0" stroke="${D}" stroke-width="1.2" fill="none"/></g>` },
  { id: 'dog', name: 'Cachorrinho', unlock: { stars: 18 }, front: () => `<g transform="translate(80 86)"><ellipse cx="-9" cy="-2" rx="4" ry="7" fill="#8d5a3b"/><ellipse cx="9" cy="-2" rx="4" ry="7" fill="#8d5a3b"/><circle r="10" fill="#d9a066"/><circle cx="-3.5" cy="-2" r="1.5" fill="${D}"/><circle cx="3.5" cy="-2" r="1.5" fill="${D}"/><ellipse cy="3" rx="2.5" ry="2" fill="${D}"/></g>` },
  { id: 'bird', name: 'Passarinho', unlock: { days: 2 }, front: () => `<g transform="translate(82 86)"><circle r="8" fill="#4fc3f7"/><path d="M7 0 l6 2 l-6 2z" fill="#ffb300"/><circle cx="3" cy="-2" r="1.5" fill="${D}"/><path d="M-6 0 q-4 -6 2 -4" fill="#29a6d9"/></g>` },
  { id: 'robot', name: 'Robozinho', unlock: { medals: 7 }, front: () => `<g transform="translate(80 86)"><path d="M0 -14 v4" stroke="#7b8794" stroke-width="2"/><circle cy="-15" r="2" fill="#ef4b5f"/><rect x="-10" y="-10" width="20" height="18" rx="4" fill="#b8c2cc"/><rect x="-6" y="-5" width="12" height="6" rx="2" fill="#2d2d3a"/><circle cx="-3" cy="-2" r="1.5" fill="#3fcf7a"/><circle cx="3" cy="-2" r="1.5" fill="#3fcf7a"/></g>` },
  { id: 'dragon', name: 'Dragãozinho', unlock: { stars: 100 }, front: () => `<g transform="translate(80 85)"><path d="M-8 -6 l-6 -6 l7 1z M8 -6 l6 -6 l-7 1z" fill="#27ae60"/><circle r="10" fill="#3fcf7a"/><path d="M-6 -9 l2 -5 l2 4 l2 -5 l2 5 l2 -4 l2 5" fill="#ffc107"/><circle cx="-3.5" cy="-1" r="1.5" fill="${D}"/><circle cx="3.5" cy="-1" r="1.5" fill="${D}"/><path d="M-3 4 q3 2 6 0" stroke="${D}" stroke-width="1.2" fill="none"/></g>` },
]

// Builder tabs, in order. Each tab has sections: 'color' sections show swatches (plus "Cor livre"),
// 'item' sections show the items drawn on the kid's own avatar.
export const TABS = [
  { id: 'skin', label: 'Pele', icon: '🙂', sections: [{ key: 'skin', kind: 'color', label: 'Cor da pele', items: SKINS }] },
  { id: 'face', label: 'Rosto', icon: '😶', sections: [{ key: 'face', label: 'Formato', items: FACES }, { key: 'nose', label: 'Nariz', items: NOSES }, { key: 'cheeks', label: 'Bochechas', items: CHEEKS }] },
  { id: 'eyes', label: 'Olhos', icon: '👀', sections: [{ key: 'eyeColor', kind: 'color', label: 'Cor dos olhos', items: EYE_COLORS }, { key: 'eyes', label: 'Olhos', items: EYES }, { key: 'brows', label: 'Sobrancelhas', items: BROWS }] },
  { id: 'mouth', label: 'Boca', icon: '👄', sections: [{ key: 'mouth', label: 'Boca', items: MOUTHS }] },
  { id: 'hair', label: 'Cabelo', icon: '💇', sections: [{ key: 'hairColor', kind: 'color', label: 'Cor do cabelo', items: HAIR_COLORS }, { key: 'hair', label: 'Penteado', items: HAIR }] },
  { id: 'top', label: 'Roupa', icon: '👕', sections: [{ key: 'topColor', kind: 'color', label: 'Cor da roupa', items: TOP_COLORS }, { key: 'top', label: 'Roupa', items: TOPS }] },
  { id: 'hat', label: 'Chapéu', icon: '🎩', sections: [{ key: 'hatColor', kind: 'color', label: 'Cor do chapéu', items: HAT_COLORS }, { key: 'hat', label: 'Chapéu', items: HATS }] },
  { id: 'acc', label: 'Acessório', icon: '🕶️', sections: [{ key: 'acc', label: 'Acessório', items: ACCS }] },
  { id: 'bg', label: 'Fundo', icon: '🖼️', sections: [{ key: 'bg', label: 'Fundo', items: BGS }] },
  { id: 'pet', label: 'Bichinho', icon: '🐾', sections: [{ key: 'pet', label: 'Bichinho', items: PETS }] },
]

// Keys added after the first version default to "nothing new", so old saved avatars look the same.
export const DEFAULT_LOOK = { skin: 's2', face: 'round', eyes: 'big', mouth: 'smile', hair: 'short', hairColor: 'h2', top: 'tee', topColor: 'c1', hat: 'none', acc: 'none', bg: 'lilac', pet: 'none', eyeColor: 'ink', brows: 'none', nose: 'none', cheeks: 'none', hatColor: 'auto', photo: '0' }
export const LOOK_KEYS = Object.keys(DEFAULT_LOOK)
export const COLOR_KEYS = ['skin', 'hairColor', 'eyeColor', 'topColor', 'hatColor']
const LISTS = Object.fromEntries(TABS.flatMap((t) => t.sections.map((s) => [s.key, s.items])))
export const listFor = (key) => LISTS[key]
export const ALL_ITEMS = [...new Set([...Object.values(LISTS).flat(), CUSTOM_COLOR])] // hat colors reuse the top swatches

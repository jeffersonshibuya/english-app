// Avatar parts: every item of the "Loja de visual" is one entry here.
//
// Como criar um item novo (how to add a new item):
//   1. Pick the category below (HAIR, TOPS, HATS, ...) and copy an existing entry.
//   2. Give it a new `id` (short, never reused) and a Portuguese `name`.
//   3. Draw it in the 100 x 100 box: the head is a circle at (50, 44) with radius 24,
//      the shoulders start at y = 72. `back` is drawn behind the head, `front` on top.
//      Each one is a function that receives the colors { skin, hair, top, dark } and returns SVG text.
//   4. Optional `unlock`: { stars: 30 } (total stars), { medals: 5 } or { days: 7 } (days played).
//      No `unlock` means free from the start. Nothing is spent: items unlock with progress.
// Only our own static SVG goes into the picture; a saved avatar only stores item ids.

export const SKINS = [
  { id: 's1', name: 'Clara', color: '#ffe0c7' },
  { id: 's2', name: 'Pêssego', color: '#f5c9a3' },
  { id: 's3', name: 'Dourada', color: '#e0a878' },
  { id: 's4', name: 'Morena', color: '#c68a5c' },
  { id: 's5', name: 'Canela', color: '#9a6440' },
  { id: 's6', name: 'Escura', color: '#6e4429' },
  { id: 's7', name: 'Verde ogro', color: '#9ccf6a', unlock: { stars: 40 } },
  { id: 's8', name: 'Azul alien', color: '#8fc4ff', unlock: { stars: 70 } },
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
]

const head = (shape) => (c) => shape(c.skin)

export const FACES = [
  { id: 'round', name: 'Redondo', front: head((s) => `<circle cx="50" cy="44" r="24" fill="${s}"/>`) },
  { id: 'oval', name: 'Oval', front: head((s) => `<ellipse cx="50" cy="45" rx="21" ry="26" fill="${s}"/>`) },
  { id: 'square', name: 'Quadrado', front: head((s) => `<rect x="27" y="21" width="46" height="48" rx="16" fill="${s}"/>`) },
  { id: 'wide', name: 'Gordinho', front: head((s) => `<ellipse cx="50" cy="46" rx="27" ry="23" fill="${s}"/>`) },
]

const D = '#2b2350' // eye/mouth ink
export const EYES = [
  { id: 'dots', name: 'Bolinhas', front: () => `<circle cx="41" cy="44" r="3.2" fill="${D}"/><circle cx="59" cy="44" r="3.2" fill="${D}"/>` },
  { id: 'big', name: 'Brilhantes', front: () => `<circle cx="41" cy="44" r="5" fill="#fff"/><circle cx="59" cy="44" r="5" fill="#fff"/><circle cx="42" cy="45" r="3.2" fill="${D}"/><circle cx="60" cy="45" r="3.2" fill="${D}"/><circle cx="43" cy="43.5" r="1.1" fill="#fff"/><circle cx="61" cy="43.5" r="1.1" fill="#fff"/>` },
  { id: 'happy', name: 'Felizes', front: () => `<path d="M36 45 q5 -6 10 0 M54 45 q5 -6 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'wink', name: 'Piscadinha', front: () => `<circle cx="41" cy="44" r="3.2" fill="${D}"/><path d="M54 45 q5 -5 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'sleepy', name: 'Sonolentos', front: () => `<path d="M36 44 h10 M54 44 h10" stroke="${D}" stroke-width="2.6" stroke-linecap="round"/>` },
  { id: 'star', name: 'Estrelas', unlock: { stars: 30 }, front: () => ['41', '59'].map((x) => `<path transform="translate(${x} 44)" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 0.8 L3.2 4.5 L0 2.3 L-3.2 4.5 L-2.2 0.8 L-5 -1.5 L-1.5 -1.5 Z" fill="#ffb300"/>`).join('') },
  { id: 'cool', name: 'Espertos', unlock: { medals: 3 }, front: () => `<path d="M36 46 q5 -4 10 0 M54 46 q5 -4 10 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M35 39 l10 -2 M65 39 l-10 -2" stroke="${D}" stroke-width="2" stroke-linecap="round"/>` },
]

export const MOUTHS = [
  { id: 'smile', name: 'Sorriso', front: () => `<path d="M43 55 q7 6 14 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'grin', name: 'Sorrisão', front: () => `<path d="M41 53 q9 11 18 0 z" fill="${D}"/><path d="M44 54.5 q6 3 12 0" stroke="#fff" stroke-width="2" fill="none"/>` },
  { id: 'oh', name: 'Uau', front: () => `<ellipse cx="50" cy="56" rx="3.5" ry="4.2" fill="${D}"/>` },
  { id: 'tongue', name: 'Língua', front: () => `<path d="M42 54 q8 7 16 0" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M47 57 q3 6 6 0 z" fill="#ff6f8f"/>` },
  { id: 'smirk', name: 'De lado', front: () => `<path d="M44 56 q8 2 13 -3" stroke="${D}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` },
  { id: 'laugh', name: 'Gargalhada', unlock: { days: 3 }, front: () => `<path d="M40 52 q10 14 20 0 z" fill="${D}"/><path d="M45 58 q5 4 10 0 z" fill="#ff6f8f"/>` },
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
]

export const HATS = [
  { id: 'none', name: 'Nada' },
  { id: 'cap', name: 'Boné', front: (c) => `<path d="M26 32 q0 -16 24 -16 q24 0 24 16z" fill="${c.top}"/><path d="M50 32 h32 q-4 6 -32 4z" fill="${c.dark}"/>` },
  { id: 'beanie', name: 'Gorro', front: (c) => `<path d="M25 34 q0 -22 25 -22 q25 0 25 22z" fill="${c.top}"/><rect x="24" y="30" width="52" height="7" rx="3" fill="${c.dark}"/><circle cx="50" cy="11" r="5" fill="#fff"/>` },
  { id: 'bow', name: 'Laço', front: () => `<path d="M58 20 l-9 -7 v14z M58 20 l9 -7 v14z" fill="#ff6fae"/><circle cx="58" cy="20" r="3" fill="#e0428a"/>` },
  { id: 'phones', name: 'Fones', front: (c) => `<path d="M25 44 q0 -28 25 -28 q25 0 25 28" stroke="${c.dark}" stroke-width="4" fill="none"/><rect x="20" y="38" width="9" height="15" rx="4" fill="${c.top}"/><rect x="71" y="38" width="9" height="15" rx="4" fill="${c.top}"/>` },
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

// Builder tabs, in order. `colors` adds a row of color swatches to that tab.
export const CATEGORIES = [
  { key: 'skin', label: 'Pele', icon: '🙂', items: SKINS, swatch: true },
  { key: 'face', label: 'Rosto', icon: '😶', items: FACES },
  { key: 'eyes', label: 'Olhos', icon: '👀', items: EYES },
  { key: 'mouth', label: 'Boca', icon: '👄', items: MOUTHS },
  { key: 'hair', label: 'Cabelo', icon: '💇', items: HAIR, colors: { key: 'hairColor', items: HAIR_COLORS } },
  { key: 'top', label: 'Roupa', icon: '👕', items: TOPS, colors: { key: 'topColor', items: TOP_COLORS } },
  { key: 'hat', label: 'Chapéu', icon: '🎩', items: HATS },
  { key: 'acc', label: 'Acessório', icon: '🕶️', items: ACCS },
  { key: 'bg', label: 'Fundo', icon: '🖼️', items: BGS },
  { key: 'pet', label: 'Bichinho', icon: '🐾', items: PETS },
]

export const DEFAULT_LOOK = { skin: 's2', face: 'round', eyes: 'big', mouth: 'smile', hair: 'short', hairColor: 'h2', top: 'tee', topColor: 'c1', hat: 'none', acc: 'none', bg: 'lilac', pet: 'none' }
export const LOOK_KEYS = Object.keys(DEFAULT_LOOK)
const LISTS = { ...Object.fromEntries(CATEGORIES.map((c) => [c.key, c.items])), hairColor: HAIR_COLORS, topColor: TOP_COLORS }
export const listFor = (key) => LISTS[key]

// Realistic hats and accessories for the PHOTO avatar (the drawn avatar keeps its cartoon parts).
// Shading, shine, knit texture and soft shadows make them look worn on a real face.
//
// Two coordinate frames:
//   hats  -> "head frame": face width = 100, origin = top of the forehead (face mesh point 10),
//            x to the right, y down. The top of the hair is around y -40, the eyes around y +40.
//            PhotoFace moves, turns and scales this frame onto the photo (see anchors.js hatMatrix).
//   accs  -> the drawn avatar frame (100 x 100, eyes at (41,44) and (59,44)), fitted on the eyes.
// Every id in here is made from `u` (unique per picture), so two avatars on a screen never share
// a gradient. Only our own markup and checked colors (#rrggbb) go in, never user text.

const mix = (hex, f) => {
  // f < 1 darker, f > 1 lighter
  const n = parseInt(hex.slice(1, 7), 16)
  const ch = (s) => {
    const v = (n >> s) & 255
    const out = f <= 1 ? v * f : v + (255 - v) * (f - 1)
    return Math.max(0, Math.min(255, Math.round(out)))
  }
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`
}

// Soft shadow under a hat, and the fabric shading used by cap and beanie.
const shadow = (u) => `<filter id="${u}sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#000" flood-opacity=".38"/></filter>`
const fabric = (u, base) => `
  <radialGradient id="${u}fab" cx="35%" cy="25%" r="85%">
    <stop offset="0" stop-color="${mix(base, 1.35)}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${mix(base, 0.55)}"/>
  </radialGradient>
  <linearGradient id="${u}band" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${mix(base, 0.85)}"/><stop offset="1" stop-color="${mix(base, 0.6)}"/>
  </linearGradient>
  <filter id="${u}knit" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".9 .25" numOctaves="2" seed="4" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.9 .55" result="dots"/>
    <feComposite in="dots" in2="SourceGraphic" operator="in" result="tex"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="tex"/></feMerge>
  </filter>`
const gold = (u) => `
  <linearGradient id="${u}gold" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#ffcf3f"/><stop offset=".7" stop-color="#d48d00"/><stop offset="1" stop-color="#fff0a0"/>
  </linearGradient>
  <radialGradient id="${u}gem" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffd1da"/><stop offset=".4" stop-color="#ef2b4f"/><stop offset="1" stop-color="#7a0018"/></radialGradient>
  <radialGradient id="${u}gemb" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#d8f1ff"/><stop offset=".4" stop-color="#1e7bff"/><stop offset="1" stop-color="#062c78"/></radialGradient>`

// Ribs of a knit (vertical lines that follow the dome a little)
const ribs = (from, to, y1, y2, step, color) => {
  let out = ''
  for (let x = from; x <= to; x += step) out += `<path d="M${x} ${y1} Q${x * 0.92} ${(y1 + y2) / 2} ${x * 0.8} ${y2}" stroke="${color}" stroke-width="1.6" fill="none" opacity=".45"/>`
  return out
}

export const REAL_HATS = {
  cap: (c, u) => `<defs>${shadow(u)}${fabric(u, c.hat)}
    <linearGradient id="${u}viz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c.hat, 0.5)}"/><stop offset=".45" stop-color="${mix(c.hat, 0.8)}"/><stop offset="1" stop-color="${mix(c.hat, 0.45)}"/></linearGradient></defs>
    <g filter="url(#${u}sh)">
      <path d="M-60 16 C-63 -30 -32 -52 0 -52 C32 -52 63 -30 60 16 Z" fill="url(#${u}fab)"/>
      <path d="M0 -52 C-10 -30 -14 -6 -16 16 M0 -52 C10 -30 14 -6 16 16 M0 -52 C-28 -40 -44 -14 -46 16 M0 -52 C28 -40 44 -14 46 16" stroke="${mix(c.hat, 0.6)}" stroke-width="1.4" fill="none" opacity=".6"/>
      <ellipse cx="0" cy="-51" rx="6" ry="3" fill="${mix(c.hat, 0.7)}"/>
      <path d="M-26 -36 Q-12 -46 6 -46" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".18"/>
      <path d="M-62 14 Q0 4 62 14 Q56 36 0 40 Q-56 36 -62 14 Z" fill="url(#${u}viz)"/>
      <path d="M-50 26 Q0 34 50 26" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 3" fill="none" opacity=".35"/>
    </g>`,
  beanie: (c, u) => `<defs>${shadow(u)}${fabric(u, c.hat)}
    <radialGradient id="${u}pom" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eceaf2"/><stop offset="1" stop-color="#bdb8c9"/></radialGradient>
    <filter id="${u}fluff" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>
    <g filter="url(#${u}sh)">
      <g filter="url(#${u}knit)">
        <path d="M-62 20 C-66 -36 -34 -60 0 -60 C34 -60 66 -36 62 20 Z" fill="url(#${u}fab)"/>
        ${ribs(-56, 56, -50, 8, 7, mix(c.hat, 0.55))}
        <rect x="-66" y="0" width="132" height="26" rx="12" fill="url(#${u}band)"/>
        ${ribs(-62, 62, 2, 24, 5, mix(c.hat, 0.45))}
      </g>
      <circle cx="0" cy="-64" r="15" fill="url(#${u}pom)" filter="url(#${u}fluff)"/>
    </g>`,
  bow: (c, u) => `<defs>${shadow(u)}
    <linearGradient id="${u}satin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc2dc"/><stop offset=".35" stop-color="#ff5fa2"/><stop offset=".65" stop-color="#d6246f"/><stop offset="1" stop-color="#ff8cbf"/></linearGradient></defs>
    <g filter="url(#${u}sh)" transform="translate(30 -28) rotate(-12)">
      <path d="M0 0 C-10 -20 -34 -22 -36 -6 C-38 10 -14 12 0 0 Z" fill="url(#${u}satin)"/>
      <path d="M0 0 C10 -20 34 -22 36 -6 C38 10 14 12 0 0 Z" fill="url(#${u}satin)"/>
      <path d="M-4 2 L-14 26 L-6 22 L-2 30 Z M4 2 L14 26 L6 22 L2 30 Z" fill="#c81d63"/>
      <ellipse cx="0" cy="0" rx="7" ry="8" fill="#e0428a"/><ellipse cx="-2" cy="-3" rx="3" ry="2" fill="#fff" opacity=".4"/>
    </g>`,
  phones: (c, u) => `<defs>${shadow(u)}
    <linearGradient id="${u}band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c.hat, 1.3)}"/><stop offset="1" stop-color="${mix(c.hat, 0.5)}"/></linearGradient>
    <radialGradient id="${u}cup" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${mix(c.hat, 1.4)}"/><stop offset=".6" stop-color="${c.hat}"/><stop offset="1" stop-color="${mix(c.hat, 0.45)}"/></radialGradient></defs>
    <g filter="url(#${u}sh)">
      <path d="M-62 52 C-70 -30 -36 -54 0 -54 C36 -54 70 -30 62 52" stroke="url(#${u}band)" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M-40 -40 C-20 -52 20 -52 40 -40" stroke="#fff" stroke-width="2" fill="none" opacity=".35"/>
      <rect x="-78" y="38" width="24" height="40" rx="11" fill="url(#${u}cup)"/><rect x="54" y="38" width="24" height="40" rx="11" fill="url(#${u}cup)"/>
      <rect x="-60" y="42" width="8" height="32" rx="4" fill="#2b2b33"/><rect x="52" y="42" width="8" height="32" rx="4" fill="#2b2b33"/>
    </g>`,
  party: (c, u) => `<defs>${shadow(u)}
    <linearGradient id="${u}cone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c79a00"/><stop offset=".4" stop-color="#ffe27a"/><stop offset="1" stop-color="#d6a300"/></linearGradient>
    <clipPath id="${u}cc"><path d="M-32 -26 L4 -118 L34 -26 Z"/></clipPath></defs>
    <g filter="url(#${u}sh)" transform="rotate(8 0 -30)">
      <path d="M-32 -26 L4 -118 L34 -26 Z" fill="url(#${u}cone)"/>
      <g clip-path="url(#${u}cc)" opacity=".85">${[-100, -80, -60, -40].map((y) => `<path d="M-40 ${y + 14} L44 ${y}" stroke="#ef4b5f" stroke-width="7"/>`).join('')}
        ${[[-10, -70], [12, -52], [-14, -40], [8, -90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#3db7ff"/>`).join('')}</g>
      <ellipse cx="1" cy="-26" rx="34" ry="5" fill="#b07f00"/>
      <circle cx="4" cy="-120" r="8" fill="#ef4b5f"/><circle cx="1" cy="-123" r="3" fill="#fff" opacity=".5"/>
    </g>`,
  wizard: (c, u) => `<defs>${shadow(u)}
    <linearGradient id="${u}wz" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c1878"/><stop offset=".45" stop-color="#6a4ae0"/><stop offset="1" stop-color="#2c1878"/></linearGradient></defs>
    <g filter="url(#${u}sh)">
      <path d="M-46 -14 C-30 -60 -10 -100 18 -138 C14 -110 26 -60 46 -14 Z" fill="url(#${u}wz)"/>
      <ellipse cx="0" cy="-10" rx="82" ry="16" fill="#3d2690"/><ellipse cx="0" cy="-14" rx="78" ry="12" fill="#5536c0"/>
      <path d="M-44 -22 Q0 -12 44 -22 L42 -34 Q0 -24 -42 -34 Z" fill="#ffd54f"/>
      ${[[-6, -70, 5], [14, -100, 4], [-16, -44, 3], [20, -56, 3]].map(([x, y, r]) => `<path d="M${x} ${y - r * 2} l${r * 0.6} ${r * 1.4} l${r * 1.4} ${r * 0.6} l${-r * 1.4} ${r * 0.6} l${-r * 0.6} ${r * 1.4} l${-r * 0.6} ${-r * 1.4} l${-r * 1.4} ${-r * 0.6} l${r * 1.4} ${-r * 0.6}z" fill="#ffe27a"/>`).join('')}
    </g>`,
  crown: (c, u) => `<defs>${shadow(u)}${gold(u)}</defs>
    <g filter="url(#${u}sh)">
      <path d="M-44 -8 L-50 -62 L-26 -38 L0 -76 L26 -38 L50 -62 L44 -8 Z" fill="url(#${u}gold)" stroke="#a86a00" stroke-width="2" stroke-linejoin="round"/>
      <rect x="-46" y="-18" width="92" height="14" rx="4" fill="url(#${u}gold)" stroke="#a86a00" stroke-width="1.5"/>
      <circle cx="-50" cy="-64" r="5" fill="url(#${u}gold)"/><circle cx="0" cy="-78" r="6" fill="url(#${u}gold)"/><circle cx="50" cy="-64" r="5" fill="url(#${u}gold)"/>
      <ellipse cx="0" cy="-34" rx="9" ry="11" fill="url(#${u}gem)"/>
      <circle cx="-28" cy="-11" r="5" fill="url(#${u}gemb)"/><circle cx="0" cy="-11" r="5" fill="url(#${u}gem)"/><circle cx="28" cy="-11" r="5" fill="url(#${u}gemb)"/>
      <path d="M-40 -50 L-36 -16" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>
    </g>`,
  helmet: (c, u) => `<defs>
    <radialGradient id="${u}glass" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".6" stop-color="#bfe3ff" stop-opacity=".12"/><stop offset="1" stop-color="#7fb8e6" stop-opacity=".45"/></radialGradient>
    <linearGradient id="${u}ring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9d1de"/><stop offset="1" stop-color="#8b95a7"/></linearGradient></defs>
    <circle cx="0" cy="44" r="116" fill="url(#${u}glass)" stroke="url(#${u}ring)" stroke-width="11"/>
    <path d="M-74 -16 Q-56 -52 -16 -60" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".55"/>
    <path d="M72 84 Q82 62 82 40" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>`,
}

// Accessories in the drawn frame (eyes at (41,44) and (59,44), 18 apart).
export const REAL_ACCS = {
  glasses: (c, u) => `<defs>
    <linearGradient id="${u}fr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a2a"/><stop offset="1" stop-color="#1c140c"/></linearGradient>
    <linearGradient id="${u}lens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".35"/><stop offset="1" stop-color="#9ccfff" stop-opacity=".12"/></linearGradient></defs>
    <path d="M33 43 L26.5 42 M67 43 L73.5 42" stroke="url(#${u}fr)" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="41" cy="44" r="7.2" fill="url(#${u}lens)" stroke="url(#${u}fr)" stroke-width="1.5"/>
    <circle cx="59" cy="44" r="7.2" fill="url(#${u}lens)" stroke="url(#${u}fr)" stroke-width="1.5"/>
    <path d="M48 43.5 Q50 41.8 52 43.5" stroke="url(#${u}fr)" stroke-width="1.3" fill="none"/>
    <path d="M36.5 40.5 Q38.5 38.4 41.5 38.4 M54.5 40.5 Q56.5 38.4 59.5 38.4" stroke="#fff" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".75"/>`,
  shades: (c, u) => `<defs>
    <linearGradient id="${u}dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0b14"/><stop offset=".6" stop-color="#2a2a3a"/><stop offset="1" stop-color="#4c4c66"/></linearGradient>
    <filter id="${u}ss" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy=".8" stdDeviation=".7" flood-opacity=".4"/></filter></defs>
    <g filter="url(#${u}ss)">
      <path d="M31.5 40 H48 Q48 50.5 40 50.5 Q32.5 50.5 31.5 40 Z M52 40 H68.5 Q67.5 50.5 60 50.5 Q52 50.5 52 40 Z" fill="url(#${u}dk)" stroke="#0b0b14" stroke-width="1"/>
      <path d="M48 41 Q50 39.6 52 41" stroke="#0b0b14" stroke-width="1.6" fill="none"/>
      <path d="M31.5 40.6 L26.5 40 M68.5 40.6 L73.5 40" stroke="#0b0b14" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <path d="M34 42 L39 47 M55 42 L60 47" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".45"/>
    <path d="M35.5 41.2 L37 42.7 M56.5 41.2 L58 42.7" stroke="#fff" stroke-width=".7" stroke-linecap="round" opacity=".35"/>`,
  mask: (c, u) => `<defs>
    <linearGradient id="${u}mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c.top, 1.25)}"/><stop offset=".6" stop-color="${c.top}"/><stop offset="1" stop-color="${mix(c.top, 0.6)}"/></linearGradient>
    <filter id="${u}ms" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="1" stdDeviation=".8" flood-opacity=".45"/></filter></defs>
    <path filter="url(#${u}ms)" fill-rule="evenodd" fill="url(#${u}mk)" d="M28 41 Q38 34 50 38.5 Q62 34 72 41 Q71 51 62 51 Q55 51 50 47 Q45 51 38 51 Q29 51 28 41 Z M41 40 a5 3.6 0 1 0 0.01 0 Z M59 40 a5 3.6 0 1 0 0.01 0 Z"/>
    <path d="M31 41 Q38 36.5 47 39" stroke="#fff" stroke-width=".9" fill="none" opacity=".4"/>
    <path d="M28 41 L23 39.5 M72 41 L77 39.5" stroke="${mix(c.top, 0.6)}" stroke-width="1.2" stroke-linecap="round"/>`,
  freckles: () => `<g fill="#9a5a34" opacity=".42">${[[35, 51, 0.7], [37.5, 53, 0.6], [40, 51.5, 0.75], [42.5, 53.5, 0.55], [38.5, 55, 0.5], [57.5, 53.5, 0.55], [60, 51.5, 0.75], [62.5, 53, 0.6], [65, 51, 0.7], [61.5, 55, 0.5], [48.5, 49, 0.5], [51.5, 49.5, 0.45]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  blush: (c, u) => `<defs><radialGradient id="${u}bl"><stop offset="0" stop-color="#ff6f8f" stop-opacity=".42"/><stop offset="1" stop-color="#ff6f8f" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="35" cy="53" rx="7" ry="4.5" fill="url(#${u}bl)"/><ellipse cx="65" cy="53" rx="7" ry="4.5" fill="url(#${u}bl)"/>`,
}

// Color filters for the photo itself ("Filtros"), as SVG feColorMatrix values.
// id -> { name shown to the kid, matrix (20 numbers) or null, vignette? }
export const PHOTO_FILTERS = [
  { id: 'none', name: 'Normal', icon: '🙂' },
  { id: 'sun', name: 'Sol', icon: '☀️', matrix: '1.15 .05 0 0 .03  .03 1.05 0 0 .01  0 0 .85 0 0  0 0 0 1 0' },
  { id: 'ice', name: 'Gelo', icon: '❄️', matrix: '.9 0 0 0 0  0 1 .05 0 .01  0 .05 1.2 0 .04  0 0 0 1 0' },
  { id: 'vivid', name: 'Vivo', icon: '🌈', saturate: 1.6, contrast: 1.08 },
  { id: 'retro', name: 'Retrô', icon: '📼', matrix: '.39 .77 .19 0 0  .35 .69 .17 0 0  .27 .53 .13 0 0  0 0 0 1 0', vignette: true },
  { id: 'pb', name: 'P&B', icon: '🖤', saturate: 0, contrast: 1.15 },
  { id: 'dream', name: 'Sonho', icon: '💜', matrix: '1 .1 .1 0 .06  .05 .95 .1 0 .03  .1 .1 1.05 0 .08  0 0 0 1 0', glow: true },
  { id: 'pop', name: 'Pop', icon: '🎨', saturate: 2, contrast: 1.25 },
]
export const filterById = (id) => PHOTO_FILTERS.find((f) => f.id === id) ?? PHOTO_FILTERS[0]

// SVG <filter> markup for a photo filter (empty for "Normal").
export function photoFilterSvg(id, u) {
  const f = filterById(id)
  if (f.id === 'none') return ''
  const steps = []
  if (f.matrix) steps.push(`<feColorMatrix type="matrix" values="${f.matrix}"/>`)
  if (f.saturate != null) steps.push(`<feColorMatrix type="saturate" values="${f.saturate}"/>`)
  if (f.contrast) {
    const k = f.contrast
    const o = (1 - k) / 2
    steps.push(`<feComponentTransfer><feFuncR type="linear" slope="${k}" intercept="${o}"/><feFuncG type="linear" slope="${k}" intercept="${o}"/><feFuncB type="linear" slope="${k}" intercept="${o}"/></feComponentTransfer>`)
  }
  steps[steps.length - 1] = steps[steps.length - 1].replace(/^<(\w+)/, '<$1 result="c"')
  if (f.glow) steps.push(`<feGaussianBlur in="c" stdDeviation="1.6" result="b"/><feBlend in="c" in2="b" mode="screen"/>`)
  return `<filter id="${u}pf" color-interpolation-filters="sRGB">${steps.join('')}</filter>`
}

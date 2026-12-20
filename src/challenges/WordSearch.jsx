import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Pic from '../components/Pic'
import Mascot from '../components/Mascot'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const DIRS = [[0, 1], [1, 0], [1, 1]] // right, down, diagonal
const ABC = 'ABCDEFGHIJKLMNOPRSTUVWY'

function build(words, size) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const grid = Array.from({ length: size }, () => Array(size).fill(''))
    const placed = []
    let ok = true
    for (const w of words) {
      const W = w.toUpperCase()
      let done = false
      for (let t = 0; t < 200 && !done; t++) {
        const [dr, dc] = DIRS[Math.floor(Math.random() * DIRS.length)]
        const r0 = Math.floor(Math.random() * (size - dr * (W.length - 1)))
        const c0 = Math.floor(Math.random() * (size - dc * (W.length - 1)))
        if (r0 < 0 || c0 < 0) continue
        const cells = [...W].map((_, k) => [r0 + dr * k, c0 + dc * k])
        if (cells.every(([r, c], k) => grid[r][c] === '' || grid[r][c] === W[k])) {
          cells.forEach(([r, c], k) => (grid[r][c] = W[k]))
          placed.push({ w, cells })
          done = true
        }
      }
      if (!done) { ok = false; break }
    }
    if (ok) {
      grid.forEach((row) => row.forEach((v, c) => (row[c] = v || ABC[Math.floor(Math.random() * ABC.length)])))
      return { grid, placed }
    }
  }
  return null
}

// Find the words: tap the first letter, then the last letter.
export default function WordSearch({ items, onResult }) {
  const size = Math.max(8, Math.max(...items.map((i) => i.en.length)) + 1)
  // if the words don't all fit, try again with fewer
  const data = useMemo(() => {
    for (let n = items.length; n > 1; n--) {
      const d = build(items.slice(0, n).map((i) => i.en), size)
      if (d) return d
    }
    return build([items[0].en], size)
  }, [items, size])
  const words = data.placed.map((p) => p.w)
  const listed = items.filter((it) => words.includes(it.en))
  const [start, setStart] = useState(null)
  const [found, setFound] = useState([]) // words
  const [wrong, setWrong] = useState(0)
  const [flash, setFlash] = useState(null)
  const key = (r, c) => `${r},${c}`
  const foundCells = new Set(data.placed.filter((p) => found.includes(p.w)).flatMap((p) => p.cells.map(([r, c]) => key(r, c))))

  const tap = (r, c) => {
    if (!start) {
      sfx.tap()
      setStart([r, c])
      return
    }
    const [r0, c0] = start
    setStart(null)
    const hit = data.placed.find((p) => {
      const a = p.cells[0], b = p.cells[p.cells.length - 1]
      return !found.includes(p.w) && ((a[0] === r0 && a[1] === c0 && b[0] === r && b[1] === c) || (b[0] === r0 && b[1] === c0 && a[0] === r && a[1] === c))
    })
    if (hit) {
      sfx.correct()
      speak(hit.w)
      const f = [...found, hit.w]
      setFound(f)
      if (f.length === words.length) setTimeout(() => onResult(wrong <= 3, 'caça-palavras'), 700)
    } else if (!(r0 === r && c0 === c)) {
      sfx.wrong()
      setWrong((n) => n + 1)
      setFlash(key(r, c))
      setTimeout(() => setFlash(null), 400)
    }
  }

  return (
    <div className="challenge lesson ws">
      <h2 className="prompt left">Caça-palavras 🔎</h2>
      <div className="owl-say ws-say">
        <span className="owl-say-owl" aria-hidden="true"><Mascot size={56} /></span>
        <div className="owl-bubble ws-bubble">
          <small>Ache estas palavras: toque na primeira letra e depois na última.</small>
          <ul className="ws-list">
            {listed.map((it) => (
              <li key={it.en} className={found.includes(it.en) ? 'done' : ''}>
                <Pic value={it.emoji} className="ws-pic" /> <span>{it.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ws-grid" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>
        {data.grid.map((row, r) =>
          row.map((ch, c) => (
            <motion.button
              key={key(r, c)}
              className={`ws-cell ${foundCells.has(key(r, c)) ? 'found' : ''} ${start && start[0] === r && start[1] === c ? 'start' : ''} ${flash === key(r, c) ? 'bad' : ''}`}
              whileTap={{ scale: 0.85 }}
              onClick={() => tap(r, c)}
            >
              {ch}
            </motion.button>
          ))
        )}
      </div>
    </div>
  )
}

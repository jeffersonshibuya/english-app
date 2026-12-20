import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Pic from '../components/Pic'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork } from '../components/AskCard'

// Builds a small crossword: each new word must cross a word already placed.
export function layout(words) {
  const sorted = [...words].sort((a, b) => b.length - a.length)
  const cells = new Map() // "r,c" -> letter
  const placed = []
  const at = (r, c) => cells.get(`${r},${c}`)
  const put = (w, r, c, dir) => {
    ;[...w].forEach((ch, k) => cells.set(dir === 'across' ? `${r},${c + k}` : `${r + k},${c}`, ch))
    placed.push({ w, r, c, dir })
  }
  const fits = (w, r, c, dir) => {
    const dr = dir === 'down' ? 1 : 0
    const dc = dir === 'across' ? 1 : 0
    if (at(r - dr, c - dc) || at(r + dr * w.length, c + dc * w.length)) return -1
    let cross = 0
    for (let k = 0; k < w.length; k++) {
      const rr = r + dr * k, cc = c + dc * k
      const cur = at(rr, cc)
      if (cur) {
        if (cur !== w[k]) return -1
        cross++
      } else if (at(rr + dc, cc + dr) || at(rr - dc, cc - dr)) return -1 // touching a neighbor word
    }
    return cross
  }
  put(sorted[0], 0, 0, 'across')
  for (const w of sorted.slice(1)) {
    let best = null
    for (const p of placed) {
      const dir = p.dir === 'across' ? 'down' : 'across'
      for (let i = 0; i < p.w.length; i++) {
        for (let j = 0; j < w.length; j++) {
          if (p.w[i] !== w[j]) continue
          const r = p.dir === 'across' ? p.r - j : p.r + i
          const c = p.dir === 'across' ? p.c + i : p.c - j
          const score = fits(w, r, c, dir)
          if (score > 0 && (!best || score > best.score)) best = { r, c, dir, score }
        }
      }
    }
    if (best) put(w, best.r, best.c, best.dir)
  }
  const rs = [...cells.keys()].map((k) => +k.split(',')[0])
  const cs = [...cells.keys()].map((k) => +k.split(',')[1])
  const r0 = Math.min(...rs), c0 = Math.min(...cs)
  const entries = placed.map((p) => ({ ...p, r: p.r - r0, c: p.c - c0 }))
  // number the clues by where they start
  const starts = [...new Set(entries.map((e) => `${e.r},${e.c}`))].sort((a, b) => {
    const [ar, ac] = a.split(',').map(Number), [br, bc] = b.split(',').map(Number)
    return ar - br || ac - bc
  })
  entries.forEach((e) => (e.num = starts.indexOf(`${e.r},${e.c}`) + 1))
  return { rows: Math.max(...rs) - r0 + 1, cols: Math.max(...cs) - c0 + 1, entries: entries.sort((a, b) => a.num - b.num) }
}

const cellsOf = (e) => [...e.w].map((_, k) => (e.dir === 'across' ? `${e.r},${e.c + k}` : `${e.r + k},${e.c}`))

export default function Crossword({ items, onResult }) {
  const byWord = Object.fromEntries(items.map((i) => [i.en.toLowerCase(), i]))
  const data = useMemo(() => layout(items.map((i) => i.en.toLowerCase())), [items])
  const [solved, setSolved] = useState([]) // words
  const [sel, setSel] = useState(data.entries[0].w)
  const [value, setValue] = useState('')
  const [wrong, setWrong] = useState(0)
  const [shake, setShake] = useState(0)
  const input = useRef(null)
  useEffect(() => input.current?.focus(), [sel])

  const letterAt = {}
  const numAt = {}
  data.entries.forEach((e) => {
    numAt[`${e.r},${e.c}`] = e.num
    cellsOf(e).forEach((k, i) => (letterAt[k] = { ch: e.w[i], words: [...(letterAt[k]?.words ?? []), e.w] }))
  })
  const shown = new Set(data.entries.filter((e) => solved.includes(e.w)).flatMap(cellsOf))
  const selCells = new Set(cellsOf(data.entries.find((e) => e.w === sel) ?? data.entries[0]))
  const current = data.entries.find((e) => e.w === sel)

  const choose = (w) => {
    if (solved.includes(w)) return
    setSel(w)
    setValue('')
  }
  const submit = (e) => {
    e.preventDefault()
    if (!current || !value.trim()) return
    if (value.trim().toLowerCase() === current.w) {
      sfx.correct()
      speak(current.w)
      const s = [...solved, current.w]
      setSolved(s)
      setValue('')
      const next = data.entries.find((x) => !s.includes(x.w))
      if (next) setSel(next.w)
      else setTimeout(() => onResult(wrong <= 2, 'cruzadinha'), 700)
    } else {
      sfx.wrong()
      setWrong((n) => n + 1)
      setShake((n) => n + 1)
    }
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Cruzadinha ✏️</h2>
      {current && !solved.includes(current.w) ? (
        <AskCard pic={byWord[current.w].emoji} label={`Pista ${current.num} ${current.dir === 'across' ? '→' : '↓'} · em inglês`} title={byWord[current.w].pt} sub={`${current.w.length} letras`} />
      ) : (
        <AskCard media={<span className="ask-pic ask-emoji" aria-hidden="true">✏️</span>} label="Cruzadinha" title="Toque numa pista" sub={`${solved.length}/${data.entries.length} palavras`} />
      )}
      <AskWork label="">
      <div className="cw-layout" style={{ '--rows': data.rows }}>
        <div className="cw-grid" style={{ gridTemplateColumns: `repeat(${data.cols}, var(--cw))`, gridTemplateRows: `repeat(${data.rows}, var(--cw))` }}>
          {Array.from({ length: data.rows * data.cols }, (_, i) => {
            const r = Math.floor(i / data.cols), c = i % data.cols
            const k = `${r},${c}`
            const cell = letterAt[k]
            if (!cell) return <div key={k} className="cw-empty" />
            return (
              <button key={k} className={`cw-cell ${selCells.has(k) ? 'sel' : ''} ${shown.has(k) ? 'ok' : ''}`} onClick={() => choose(cell.words.find((w) => !solved.includes(w)) ?? cell.words[0])}>
                {numAt[k] && <small>{numAt[k]}</small>}
                {shown.has(k) ? cell.ch : ''}
              </button>
            )
          })}
        </div>
        <ol className="cw-clues">
          {data.entries.map((e) => (
            <li key={e.w} className={`${sel === e.w ? 'sel' : ''} ${solved.includes(e.w) ? 'done' : ''}`} onClick={() => choose(e.w)}>
              <b>{e.num}{e.dir === 'across' ? '→' : '↓'}</b>
              <Pic value={byWord[e.w].emoji} className="cw-pic" />
              <span>{solved.includes(e.w) ? e.w : `${byWord[e.w].pt} (${e.w.length})`}</span>
            </li>
          ))}
        </ol>
      </div>
      {current && !solved.includes(current.w) && (
        <>
          <motion.form key={shake} onSubmit={submit} className="type-form cw-form" animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
            <input ref={input} className="type-input" value={value} onChange={(e) => setValue(e.target.value)} autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={14}
              placeholder={`${current.num} ${current.dir === 'across' ? '→' : '↓'} em inglês`} />
            <motion.button className="check-btn inline" whileTap={{ scale: 0.96 }} disabled={!value.trim()}>Verificar</motion.button>
          </motion.form>
        </>
      )}
      </AskWork>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Pic from '../components/Pic'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork } from '../components/AskCard'

// Classic memory: find the pairs. Every card shows the picture AND the English name.
export default function MemoryGame({ items, onResult }) {
  const cards = useMemo(() => shuffle(items.flatMap((it, i) => [{ id: `${i}a`, pair: i, it }, { id: `${i}b`, pair: i, it }])), [items])
  const [open, setOpen] = useState([]) // ids flipped this turn
  const [found, setFound] = useState([]) // pair numbers
  const [moves, setMoves] = useState(0)
  const [busy, setBusy] = useState(false)

  const flip = (c) => {
    if (busy || open.includes(c.id) || found.includes(c.pair)) return
    sfx.tap()
    speak(c.it.en)
    const next = [...open, c.id]
    setOpen(next)
    if (next.length < 2) return
    setMoves((m) => m + 1)
    const [a, b] = next.map((id) => cards.find((x) => x.id === id))
    if (a.pair === b.pair) {
      sfx.correct()
      const f = [...found, a.pair]
      setFound(f)
      setOpen([])
      if (f.length === items.length) setTimeout(() => onResult(true, `${moves + 1} jogadas`), 600)
    } else {
      setBusy(true)
      setTimeout(() => {
        setOpen([])
        setBusy(false)
      }, 1000)
    }
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Jogo da memória 🧠</h2>
      <AskCard media={<span className="ask-pic ask-emoji" aria-hidden="true">🃏</span>} label="Ache os pares" title={`Pares: ${found.length}/${items.length}`} sub={`Jogadas: ${moves} · figura + palavra`} />
      <AskWork label="">
      <div className={`memory-grid n${cards.length}`}>
        {cards.map((c) => {
          const up = open.includes(c.id) || found.includes(c.pair)
          return (
            <button key={c.id} className="mem-card" onClick={() => flip(c)} aria-label={up ? c.it.en : 'Carta virada'}>
              <motion.div key={up ? 'front' : 'back'} className="mem-inner" initial={{ rotateY: 90 }} animate={{ rotateY: 0 }} transition={{ duration: 0.22 }}>
                {up ? (
                  <div className={`mem-front ${found.includes(c.pair) ? 'found' : ''}`}>
                    <Pic value={c.it.emoji} className="mem-pic" />
                    <b>{c.it.en}</b>
                  </div>
                ) : (
                  <div className="mem-back">❓</div>
                )}
              </motion.div>
            </button>
          )
        })}
      </div>
      </AskWork>
    </div>
  )
}

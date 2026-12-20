import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Pic from '../components/Pic'
import Mascot from '../components/Mascot'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const ABC = 'abcdefghijklmnopqrstuvwxyz'

// Some letters are missing: tap letters to fill the blanks, then "Verificar" (same look as Soletrar).
export default function CompleteWord({ item, onResult }) {
  const word = item.en
  const { hidden, choices } = useMemo(() => {
    const idx = [...word].map((c, i) => i).filter((i) => i > 0 && /[a-z]/i.test(word[i]))
    const n = word.length <= 4 ? 1 : word.length <= 7 ? 2 : 3
    const hidden = shuffle(idx).slice(0, n).sort((a, b) => a - b)
    const need = hidden.map((i) => word[i].toLowerCase())
    const extra = shuffle(ABC.split('').filter((c) => !need.includes(c))).slice(0, 4 - Math.min(n, 2) + 1)
    return { hidden, choices: shuffle([...need, ...extra]).map((ch, id) => ({ ch, id })) }
  }, [word])
  const [fill, setFill] = useState(() => hidden.map(() => null)) // choice id per blank, or null
  const [checked, setChecked] = useState(false)

  const nextK = fill.indexOf(null)
  const full = nextK < 0
  const okAt = (k) => fill[k] !== null && choices[fill[k]].ch === word[hidden[k]].toLowerCase()
  const allOk = full && hidden.every((_, k) => okAt(k))

  const pick = (c) => {
    if (checked || full || fill.includes(c.id)) return
    sfx.tap()
    const n = fill.slice()
    n[nextK] = c.id
    setFill(n)
  }
  const clearAt = (k) => {
    if (checked || fill[k] === null) return
    const n = fill.slice()
    n[k] = null
    setFill(n)
  }
  const erase = () => {
    const k = fill.findLastIndex((x) => x !== null)
    if (k >= 0) clearAt(k)
  }
  const check = () => {
    if (!full || checked) return
    setChecked(true)
    if (allOk) sfx.correct()
    else sfx.wrong()
    speak(word)
    onResult(allOk, word)
  }

  return (
    <div className="challenge lesson spell">
      <h2 className="prompt left">Complete a palavra</h2>
      <motion.div className="spell-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Pic value={item.emoji} className="spell-pic" />
        <div className="spell-info">
          <small>Em português</small>
          <b>{item.pt}</b>
          <button className="spell-listen" onClick={() => speak(word)} aria-label="Ouvir em inglês">🔊 Ouvir</button>
        </div>
        <span className="spell-owl" aria-hidden="true"><Mascot size={48} /></span>
      </motion.div>

      <motion.div className="spell-slots" role="group" aria-label="A palavra" style={{ '--n': word.length }}
        animate={checked && !allOk ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        {[...word].map((c, i) => {
          const k = hidden.indexOf(i)
          if (k === -1) return c === ' ' ? <span key={i} className="spell-gap" /> : <span key={i} className="spell-slot given">{c}</span>
          const id = fill[k]
          const ch = id === null ? '' : choices[id].ch
          const state = checked ? (okAt(k) ? 'ok' : 'bad') : id !== null ? 'filled' : k === nextK ? 'next' : ''
          return (
            <button key={i} className={`spell-slot ${state}`} onClick={() => clearAt(k)}
              aria-label={ch ? `Letra ${ch}: toque para tirar` : `Espaço vazio ${k + 1}`}>
              <AnimatePresence>
                {ch && <motion.span key={id} initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{ch}</motion.span>}
              </AnimatePresence>
              {state === 'next' && <i className="spell-caret" aria-hidden="true" />}
            </button>
          )
        })}
      </motion.div>

      <div className="spell-bank" role="group" aria-label="Letras">
        {choices.map((c) => {
          const used = fill.includes(c.id)
          return (
            <motion.button key={c.id} className={`spell-tile ${used ? 'used' : ''}`} disabled={used || checked} whileTap={{ scale: 0.88 }}
              onClick={() => pick(c)} aria-label={used ? 'Letra usada' : `Letra ${c.ch}`}>
              {used ? '' : c.ch}
            </motion.button>
          )
        })}
      </div>
      <button className="spell-erase" onClick={erase} disabled={checked}>⌫ Apagar</button>

      <AnimatePresence>
        {!checked && (
          <motion.div className="check-bar" initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }}>
            <button className="check-btn" disabled={!full} onClick={check}>Verificar</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

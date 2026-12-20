import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork } from '../components/AskCard'
import { useDifficulty, lookAlike } from '../lib/difficulty'

const EXTRA = 'abcdefghijklmnoprstuwy'

// Tap letters to spell the word (two extra letters make it a little harder), then "Verificar".
// Tap a letter in the answer to take it back, or "Apagar" for the last one.
export default function SpellTiles({ item, onResult }) {
  const word = item.en
  const { similar } = useDifficulty()
  // similar (difficulty): three extra letters that look or sound like letters of the word
  const tiles = useMemo(() => {
    const near = similar ? shuffle([...new Set([...word].flatMap((c) => [...lookAlike(c)]))].filter((c) => !word.includes(c))) : []
    const rest = shuffle(EXTRA.split('').filter((c) => !word.includes(c) && !near.includes(c)))
    const extras = [...near, ...rest].slice(0, similar ? 3 : 2)
    return shuffle([...word.split(''), ...extras]).map((ch, i) => ({ ch, id: i }))
  }, [word, similar])
  const [slots, setSlots] = useState(() => word.split('').map(() => null)) // tile id per letter, or null
  const [checked, setChecked] = useState(false)

  const nextIdx = slots.indexOf(null)
  const full = nextIdx < 0
  const letterAt = (i) => (slots[i] === null ? '' : tiles[slots[i]].ch)

  const pick = (t) => {
    if (checked || full || slots.includes(t.id)) return
    sfx.tap()
    const n = slots.slice()
    n[nextIdx] = t.id
    setSlots(n)
  }
  const clearAt = (i) => {
    if (checked || slots[i] === null) return
    const n = slots.slice()
    n[i] = null
    setSlots(n)
  }
  const erase = () => {
    if (checked) return
    const k = slots.findLastIndex((x) => x !== null)
    if (k >= 0) clearAt(k)
  }
  const check = () => {
    if (!full || checked) return
    setChecked(true)
    const ok = slots.map((id) => tiles[id].ch).join('') === word
    if (ok) sfx.correct()
    else sfx.wrong()
    speak(word)
    onResult(ok, word)
  }

  return (
    <div className="challenge lesson spell">
      <h2 className="prompt left">Como se escreve em inglês?</h2>
      <AskCard pic={item.emoji} label="Em português" title={item.pt} say={word} autoPlay={false} />
      <AskWork label="Monte a palavra">

      <motion.div className="spell-slots" role="group" aria-label="Sua resposta" style={{ '--n': word.length }}
        animate={checked && slots.map((id) => tiles[id].ch).join('') !== word ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        {slots.map((id, i) => {
          const ch = letterAt(i)
          const state = checked ? (ch === word[i] ? 'ok' : 'bad') : id !== null ? 'filled' : i === nextIdx ? 'next' : ''
          return (
            <button key={i} className={`spell-slot ${state}`} onClick={() => clearAt(i)}
              aria-label={ch ? `Letra ${ch}, posição ${i + 1}: toque para tirar` : `Espaço ${i + 1} vazio`}>
              <AnimatePresence>
                {ch && <motion.span key={id} initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{ch}</motion.span>}
              </AnimatePresence>
              {state === 'next' && <i className="spell-caret" aria-hidden="true" />}
            </button>
          )
        })}
      </motion.div>

      <div className="spell-bank" role="group" aria-label="Letras">
        {tiles.map((t) => {
          const used = slots.includes(t.id)
          return (
            <motion.button key={t.id} className={`spell-tile ${used ? 'used' : ''}`} disabled={used || checked} whileTap={{ scale: 0.88 }}
              onClick={() => pick(t)} aria-label={used ? 'Letra usada' : `Letra ${t.ch}`}>
              {used ? '' : t.ch}
            </motion.button>
          )
        })}
      </div>
      <button className="spell-erase" onClick={erase} disabled={checked}>⌫ Apagar</button>
      </AskWork>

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

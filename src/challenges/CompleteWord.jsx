import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Pic from '../components/Pic'
import SpeakButtons from '../components/SpeakButtons'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const ABC = 'abcdefghijklmnopqrstuvwxyz'

// Some letters are missing; tap the right letters to complete the word.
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
  const [filled, setFilled] = useState([]) // choice ids, in blank order
  const [result, setResult] = useState(null)

  const tap = (c) => {
    if (result || filled.includes(c.id)) return
    sfx.tap()
    const next = [...filled, c.id]
    setFilled(next)
    if (next.length === hidden.length) {
      const ok = next.every((id, k) => choices[id].ch === word[hidden[k]].toLowerCase())
      setResult(ok ? 'right' : 'wrong')
      if (ok) sfx.correct()
      else sfx.wrong()
      speak(word)
      onResult(ok, word)
    }
  }

  return (
    <div className="challenge">
      <h2 className="prompt">Complete a palavra</h2>
      <motion.div className="big-pic" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
        <Pic value={item.emoji} className="big-pic-inner" />
      </motion.div>
      <SpeakButtons text={word} autoPlay={false} />
      <motion.div className={`complete-word ${result ?? ''}`} animate={result === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        {[...word].map((c, i) => {
          const k = hidden.indexOf(i)
          if (k === -1) return <span key={i} className={c === ' ' ? 'cw-space' : 'cw-letter'}>{c}</span>
          const id = filled[k]
          const shown = result ? word[i] : id !== undefined ? choices[id].ch : ''
          return (
            <motion.span key={i} className={`cw-blank ${id !== undefined ? 'has' : ''} ${k === filled.length && !result ? 'next' : ''}`} animate={id !== undefined ? { scale: [1.3, 1] } : {}}>
              {shown || '_'}
            </motion.span>
          )
        })}
      </motion.div>
      <div className="tiles">
        {choices.map((c) => (
          <motion.button key={c.id} className={`tile ${filled.includes(c.id) ? 'used' : ''}`} whileTap={{ scale: 0.85 }} whileHover={{ y: -4 }} onClick={() => tap(c)}>
            {c.ch}
          </motion.button>
        ))}
        <motion.button className="tile tile-undo" whileTap={{ scale: 0.85 }} onClick={() => !result && setFilled(filled.slice(0, -1))} aria-label="Apagar">⌫</motion.button>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import VerbScene from '../components/VerbScene'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

// Build the sentence by tapping word blocks in order.
export default function SentenceBuild({ item, onResult }) {
  const target = item.words.join(' ')
  const blocks = useMemo(() => {
    let s = shuffle(item.words.map((w, i) => ({ w, id: i })))
    // avoid showing it already solved
    if (s.map((b) => b.w).join(' ') === target) s = [...s.slice(1), s[0]]
    return s
  }, [item, target])
  const [line, setLine] = useState([]) // block ids in order
  const [result, setResult] = useState(null)

  const add = (b) => {
    if (result) return
    sfx.tap()
    setLine([...line, b.id])
  }
  const remove = (id) => !result && setLine(line.filter((x) => x !== id))

  const check = () => {
    const attempt = line.map((id) => blocks.find((b) => b.id === id).w).join(' ')
    const ok = attempt === target
    setResult(ok ? 'right' : 'wrong')
    if (ok) sfx.correct()
    else sfx.wrong()
    speak(target)
    onResult(ok, target)
  }

  return (
    <div className="challenge">
      <h2 className="prompt">Monte a frase</h2>
      <VerbScene emoji={item.emoji} anim={item.anim} prop={item.prop} size={80} />
      <p className="hint">“{item.pt}”</p>
      <LayoutGroup>
        <motion.div className={`sentence-line ${result ?? ''}`} animate={result === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
          {line.length === 0 && <span className="placeholder">toque nas palavras abaixo</span>}
          {line.map((id) => {
            const b = blocks.find((x) => x.id === id)
            return (
              <motion.button layoutId={`b${id}`} key={id} className="block in-line" onClick={() => remove(id)}>
                {b.w}
              </motion.button>
            )
          })}
        </motion.div>
        <div className="block-bank">
          {blocks
            .filter((b) => !line.includes(b.id))
            .map((b) => (
              <motion.button layoutId={`b${b.id}`} key={b.id} className="block" whileTap={{ scale: 0.88 }} onClick={() => add(b)}>
                {b.w}
              </motion.button>
            ))}
        </div>
      </LayoutGroup>
      <motion.button
        className="btn btn-primary"
        whileTap={{ scale: 0.92 }}
        disabled={!!result || line.length !== blocks.length}
        onClick={check}
      >
        Conferir
      </motion.button>
    </div>
  )
}

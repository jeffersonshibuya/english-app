import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { gapFull } from '../data/levels/index.js'
import AskCard, { AskWork, AskEmoji } from '../components/AskCard'

// Pick the missing word. After answering, the full sentence is spoken.
export default function GapPick({ item, onResult }) {
  const options = useMemo(() => shuffle(item.options), [item])
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null
  const [before, after] = item.text.split('___')

  const choose = (opt) => {
    if (done) return
    setChosen(opt)
    const ok = opt === item.answer
    if (ok) sfx.correct()
    else sfx.wrong()
    speak(gapFull(item))
    onResult(ok, gapFull(item))
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Complete a frase</h2>
      <AskCard media={<AskEmoji value={item.emoji} />} label="Em português" title={`“${item.pt}”`} titleClass="ask-sentence">
      <motion.div className="gap-sentence" animate={done && chosen !== item.answer ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        {before}
        <span className={`gap-blank ${done ? (chosen === item.answer ? 'right' : 'wrong') : ''}`}>{done ? item.answer : '?'}</span>
        {after}
      </motion.div>
      </AskCard>
      <AskWork label="Escolha a palavra">
      <div className="gap-options">
        {options.map((opt, i) => {
          const state = !done ? '' : opt === item.answer ? 'right' : opt === chosen ? 'wrong' : 'dim'
          return (
            <motion.button
              key={opt}
              className={`card word-card ${state}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: done ? 0 : 0.15 + i * 0.07 }}
              whileHover={!done ? { scale: 1.06 } : {}}
              whileTap={!done ? { scale: 0.92 } : {}}
              onClick={() => choose(opt)}
            >
              {opt}
            </motion.button>
          )
        })}
      </div>
      </AskWork>
    </div>
  )
}

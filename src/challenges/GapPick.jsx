import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { gapFull } from '../data/levels/index.js'
import AskCard, { AskWork, AskEmoji, HintButton } from '../components/AskCard'
import { usePtHint } from '../lib/difficulty'

// Pick the missing word. After answering, the full sentence is spoken.
// When the level hides the Portuguese (difficulty.ptHint) the English sentence, its context and the
// picture are the prompt: no audio before answering, it would say the answer.
export default function GapPick({ item, onResult }) {
  const options = useMemo(() => shuffle(item.options), [item])
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null
  const [before, after] = item.text.split('___')
  const pt = usePtHint(gapFull(item))

  const choose = (opt) => {
    if (done) return
    setChosen(opt)
    const ok = opt === item.answer
    if (ok) sfx.correct()
    else {
      sfx.wrong()
      pt.miss()
    }
    speak(gapFull(item))
    onResult(ok, gapFull(item))
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Complete a frase</h2>
      <AskCard media={<AskEmoji value={item.emoji} />} label={pt.show ? 'Em português' : 'Complete a frase em inglês'}
        title={pt.show ? `“${item.pt}”` : null} titleClass="ask-sentence" actions={!pt.show && <HintButton onClick={pt.reveal} />}>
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

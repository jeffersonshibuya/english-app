import { useState } from 'react'
import { motion } from 'framer-motion'
import VerbScene from '../components/VerbScene'
import AskCard, { AskWork } from '../components/AskCard'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

// Watch the animation and pick the matching verb.
export default function VerbPick({ item, options, onResult }) {
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null

  const choose = (opt) => {
    if (done) return
    setChosen(opt.en)
    const ok = opt.en === item.en
    if (ok) sfx.correct()
    else sfx.wrong()
    speak(item.en)
    onResult(ok, item.en)
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">O que ele está fazendo?</h2>
      <AskCard media={<div className="ask-scene"><VerbScene emoji={item.emoji} anim={item.anim} prop={item.prop} size={64} /></div>} label="Olhe a cena" title="Qual é a ação?" sub="Escolha o verbo em inglês" />
      <AskWork label="Escolha o verbo">
      <div className="grid-words">
        {options.map((opt, i) => {
          const state = !done ? '' : opt.en === item.en ? 'right' : opt.en === chosen ? 'wrong' : 'dim'
          return (
            <motion.button
              key={opt.en}
              className={`card word-card ${state}`}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={state === 'wrong' ? { x: [0, -10, 10, -6, 6, 0], opacity: 1, scale: 1 } : { opacity: 1, scale: 1 }}
              transition={{ delay: done ? 0 : 0.2 + i * 0.07 }}
              whileHover={!done ? { scale: 1.06 } : {}}
              whileTap={!done ? { scale: 0.92 } : {}}
              onClick={() => choose(opt)}
            >
              to {opt.en}
            </motion.button>
          )
        })}
      </div>
      </AskWork>
    </div>
  )
}

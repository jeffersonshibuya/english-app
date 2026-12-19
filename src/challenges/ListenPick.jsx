import { useState } from 'react'
import { motion } from 'framer-motion'
import SpeakButtons from '../components/SpeakButtons'
import { sfx } from '../lib/sfx'
import Pic from '../components/Pic'

export default function ListenPick({ item, options, onResult }) {
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null

  const choose = (opt) => {
    if (done) return
    setChosen(opt.en)
    const ok = opt.en === item.en
    if (ok) sfx.correct()
    else sfx.wrong()
    onResult(ok, item.en)
  }

  return (
    <div className="challenge">
      <h2 className="prompt">Ouça e toque na figura certa</h2>
      <SpeakButtons text={item.en} big />
      <div className="grid-cards">
        {options.map((opt, i) => {
          const state = !done ? '' : opt.en === item.en ? 'right' : opt.en === chosen ? 'wrong' : 'dim'
          return (
            <motion.button
              key={opt.en}
              className={`card pic-card ${state}`}
              initial={{ opacity: 0, y: 30, rotate: -4 }}
              animate={state === 'wrong' ? { x: [0, -12, 12, -8, 8, 0], opacity: 1, y: 0, rotate: 0 } : { opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: done ? 0 : i * 0.07 }}
              whileHover={!done ? { scale: 1.05, rotate: 2 } : {}}
              whileTap={!done ? { scale: 0.92 } : {}}
              onClick={() => choose(opt)}
            >
              <Pic value={opt.emoji} />
              {done && <span className="pic-label">{opt.en}</span>}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

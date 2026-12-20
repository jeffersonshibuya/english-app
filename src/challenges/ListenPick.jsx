import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButtons from '../components/SpeakButtons'
import { sfx } from '../lib/sfx'
import Pic from '../components/Pic'

// Listen, pick a picture, then "Verificar" (the child can change their mind before checking).
// The words stay hidden until the answer is checked, so the child listens instead of reading.
export default function ListenPick({ item, options, onResult }) {
  const [picked, setPicked] = useState(null)
  const [checked, setChecked] = useState(false)

  const check = () => {
    if (!picked || checked) return
    setChecked(true)
    const ok = picked === item.en
    if (ok) sfx.correct()
    else sfx.wrong()
    onResult(ok, item.en)
  }

  return (
    <div className="challenge lesson">
      <h2 className="prompt left">Ouça e toque na figura certa</h2>
      <SpeakButtons text={item.en} bubble />
      <div className={`grid-cards lesson-cards ${options.length > 4 ? 'many' : ''}`} role="group" aria-label="Opções">
        {options.map((opt, i) => {
          const state = !checked ? (picked === opt.en ? 'picked' : '') : opt.en === item.en ? 'right' : opt.en === picked ? 'wrong' : 'dim'
          return (
            <motion.button
              key={opt.en}
              className={`card pic-card ${state}`}
              aria-pressed={picked === opt.en}
              initial={{ opacity: 0, y: 30 }}
              animate={state === 'wrong' ? { x: [0, -12, 12, -8, 8, 0], opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ delay: checked ? 0 : i * 0.06 }}
              whileTap={!checked ? { scale: 0.95 } : {}}
              onClick={() => !checked && setPicked(opt.en)}
            >
              <Pic value={opt.emoji} />
              {checked && <span className="pic-label">{opt.en}</span>}
              {state === 'right' && <span className="card-badge ok" aria-label="Resposta certa">✓</span>}
              {state === 'wrong' && <span className="card-badge bad" aria-label="Sua escolha">✕</span>}
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence>
        {!checked && (
          <motion.div className="check-bar" initial={{ y: 120 }} animate={{ y: 0 }} exit={{ y: 120 }}>
            <button className="check-btn" disabled={!picked} onClick={check}>Verificar</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

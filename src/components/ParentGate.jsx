import { useState } from 'react'
import { motion } from 'framer-motion'

// Parents' area: a multiplication question so the kids can't open it themselves.
// gate={false} shows the content straight away (same modal look).
export default function ParentGate({ title, onClose, children, gate = true }) {
  const [a] = useState(() => 12 + Math.floor(Math.random() * 8))
  const [b] = useState(() => 6 + Math.floor(Math.random() * 4))
  const [answer, setAnswer] = useState('')
  const open = !gate || Number(answer) === a * b
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        {open ? children : (
          <div className="gate">
            <p>Área dos pais. Quanto é {a} × {b}?</p>
            <input id="gate-answer" className="type-input" inputMode="numeric" value={answer} onChange={(e) => setAnswer(e.target.value)} autoFocus />
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

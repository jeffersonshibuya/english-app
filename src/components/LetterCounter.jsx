import { motion } from 'framer-motion'

// Big "typed / total" badge: orange while typing, green when the count matches, red when there are too many.
export default function LetterCounter({ typed, total, unit = 'letras' }) {
  const state = typed === total ? 'ok' : typed > total ? 'over' : 'under'
  return (
    <motion.div className={`counter counter-${state}`} key={state} initial={{ scale: 0.85 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400 }}>
      <span className="counter-num">
        <motion.b key={typed} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{typed}</motion.b> / {total}
      </span>
      <span className="counter-unit">{state === 'ok' ? `${unit} ✓` : state === 'over' ? `${unit} a mais!` : unit}</span>
      {total <= 14 && unit === 'letras' && (
        <span className="counter-dots" aria-hidden>
          {Array.from({ length: Math.max(total, typed) }, (_, i) => (
            <i key={i} className={i < typed ? (i < total ? 'on' : 'extra') : ''} />
          ))}
        </span>
      )}
    </motion.div>
  )
}

export const letters = (t) => t.replace(/[^\p{L}\p{N}']/gu, '').length
export const wordCount = (t) => t.trim().split(/\s+/).filter(Boolean).length

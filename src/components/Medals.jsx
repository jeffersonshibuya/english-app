import { motion } from 'framer-motion'
import { MEDALS } from '../data/medals'

export default function Medals({ profile, onClose }) {
  const have = new Set(profile.medals)
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ scale: 0.7, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.7 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>🏅 Medalhas de {profile.name}</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        <p className="modal-sub">{have.size} de {MEDALS.length} conquistadas</p>
        <div className="medal-grid">
          {MEDALS.map((m, i) => (
            <motion.div key={m.id} className={`medal ${have.has(m.id) ? 'on' : ''}`} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.03 }}>
              <span className="medal-icon">{have.has(m.id) ? m.icon : '🔒'}</span>
              <b>{m.title}</b>
              <small>{m.desc}</small>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

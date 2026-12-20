import { motion } from 'framer-motion'

// Simple modal with a title and a close button. (It used to ask a multiplication question;
// parents now confirm everything in Área dos pais, behind their PIN.)
export default function ParentGate({ title, onClose, children }) {
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  )
}

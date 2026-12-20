import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { speak } from '../lib/speech'
import Mascot from './Mascot'
import Pic from './Pic'

// The "request" header of every exercise (same look as the spelling mock):
// a white card with the picture, what to do, the audio buttons and the owl.
// `say`: English text to hear (auto-plays once). `onListen`: custom audio instead.
const graphemes = (s) => (typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter().segment(s)].length : [...s].length)

// One or more emoji as the card's picture (two emoji get a smaller size).
export function AskEmoji({ value }) {
  return <span className={`ask-pic ask-emoji ${graphemes(value) > 1 ? 'multi' : ''}`} aria-hidden="true">{value}</span>
}

export default function AskCard({ pic, media, label, title, titleClass = '', sub, say, onListen, autoPlay = true, listenLabel = 'Ouvir', actions, children }) {
  useEffect(() => {
    if (!say || !autoPlay) return
    const t = setTimeout(() => speak(say), 350)
    return () => clearTimeout(t)
  }, [say, autoPlay])

  const hasAudio = !!(say || onListen)
  return (
    <motion.section className="ask-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} aria-label="Pedido">
      <div className="ask-row">
        {media ?? (pic && <Pic value={pic} className="ask-pic" />)}
        <div className="ask-info">
          {label && <small>{label}</small>}
          {title && <b className={`ask-title ${titleClass}`}>{title}</b>}
          {sub && <span className="ask-sub">{sub}</span>}
          {(hasAudio || actions) && (
            <span className="ask-audio">
              {hasAudio && <motion.button className="spell-listen" whileTap={{ scale: 0.92 }} onClick={() => (onListen ? onListen() : speak(say))} aria-label="Ouvir em inglês">🔊 {listenLabel}</motion.button>}
              {say && (
                <motion.button className="ask-slow" whileTap={{ scale: 0.92 }} onClick={() => speak(say, { slow: true })} aria-label="Ouvir devagar" title="Ouvir devagar">🐢</motion.button>
              )}
              {actions}
            </span>
          )}
        </div>
      </div>
      {children && <div className="ask-body">{children}</div>}
      <span className="spell-owl" aria-hidden="true"><Mascot size={44} /></span>
    </motion.section>
  )
}

// The answer area, kept apart from the request.
export function AskWork({ label = 'Sua resposta', className = '', children }) {
  return (
    <section className={`ask-work ${className}`} aria-label={label}>
      {label && <small className="ask-work-label">{label}</small>}
      {children}
    </section>
  )
}

// "💡 Dica": shows the Portuguese translation when the level hides it (difficulty.ptHint).
// Goes in AskCard's `actions`, next to the audio buttons.
export function HintButton({ onClick }) {
  return (
    <motion.button className="ask-link ask-hint" whileTap={{ scale: 0.92 }} onClick={onClick} aria-label="Mostrar a tradução em português" title="Mostrar a tradução">
      💡 Dica
    </motion.button>
  )
}

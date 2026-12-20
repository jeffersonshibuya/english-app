import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { speak } from '../lib/speech'
import Mascot from './Mascot'

// Big speaker button + slow (turtle) button. Plays once on mount when autoPlay.
// `bubble`: the owl "says" it, in a speech bubble (lesson design).
export default function SpeakButtons({ text, autoPlay = true, big = false, bubble = false }) {
  useEffect(() => {
    if (!autoPlay) return
    const t = setTimeout(() => speak(text), 350)
    return () => clearTimeout(t)
  }, [text, autoPlay])

  if (bubble) {
    return (
      <div className="owl-say">
        <span className="owl-say-owl"><Mascot size={64} /></span>
        <div className="owl-bubble">
          <span className="owl-ring-wrap">
            <span className="owl-ring" aria-hidden="true" />
            <motion.button className="owl-play" whileTap={{ scale: 0.9 }} onClick={() => speak(text)} aria-label="Ouvir de novo" title="Ouvir de novo">🔊</motion.button>
          </span>
          <motion.button className="owl-slow" whileTap={{ scale: 0.9 }} onClick={() => speak(text, { slow: true })} aria-label="Ouvir devagar" title="Ouvir devagar">🐢</motion.button>
          <span className="owl-hint">Toque para ouvir de novo</span>
        </div>
      </div>
    )
  }

  return (
    <div className="speak-row">
      <motion.button
        className={`speak-btn ${big ? 'speak-big' : ''}`}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.06 }}
        onClick={() => speak(text)}
        aria-label="Ouvir"
        title="Ouvir"
      >
        🔊
      </motion.button>
      <motion.button
        className="speak-btn speak-slow"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.06 }}
        onClick={() => speak(text, { slow: true })}
        aria-label="Ouvir devagar"
        title="Ouvir devagar"
      >
        🐢
      </motion.button>
    </div>
  )
}

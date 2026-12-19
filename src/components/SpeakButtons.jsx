import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { speak } from '../lib/speech'

// Big speaker button + slow (turtle) button. Plays once on mount when autoPlay.
export default function SpeakButtons({ text, autoPlay = true, big = false }) {
  useEffect(() => {
    if (!autoPlay) return
    const t = setTimeout(() => speak(text), 350)
    return () => clearTimeout(t)
  }, [text, autoPlay])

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

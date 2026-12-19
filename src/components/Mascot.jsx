import { motion } from 'framer-motion'

// Ollie the owl: our guide. mood: idle | happy | sad
export default function Mascot({ mood = 'idle', size = 64, say }) {
  const anim =
    mood === 'happy'
      ? { y: [0, -20, 0], rotate: [0, -10, 10, 0] }
      : mood === 'sad'
      ? { rotate: [0, -8, 8, 0], y: 4 }
      : { y: [0, -6, 0] }
  return (
    <div className="mascot">
      <motion.div
        style={{ fontSize: size }}
        animate={anim}
        transition={{ duration: mood === 'idle' ? 2.4 : 0.6, repeat: mood === 'idle' ? Infinity : 1 }}
      >
        🦉
      </motion.div>
      {say && (
        <motion.div className="bubble" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} key={say}>
          {say}
        </motion.div>
      )}
    </div>
  )
}

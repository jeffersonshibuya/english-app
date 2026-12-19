import { motion } from 'framer-motion'

// Each action is an emoji actor with its own looping animation.
const ANIMS = {
  run: { animate: { x: [-70, 70], scaleX: [1, 1] }, transition: { duration: 0.9, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }, flip: true },
  walk: { animate: { x: [-50, 50] }, transition: { duration: 2.2, repeat: Infinity, repeatType: 'mirror', ease: 'linear' }, flip: true },
  jump: { animate: { y: [0, -70, 0], scaleY: [0.85, 1.1, 0.85] }, transition: { duration: 0.8, repeat: Infinity, ease: 'easeOut' } },
  swim: { animate: { x: [-60, 60], y: [0, -10, 0, 10, 0], rotate: [-8, 8, -8] }, transition: { duration: 2.4, repeat: Infinity, repeatType: 'mirror' }, water: true },
  eat: { animate: { scale: [1, 1.15, 1], rotate: [0, -6, 0] }, transition: { duration: 0.6, repeat: Infinity } },
  sleep: { animate: { scale: [1, 1.06, 1], rotate: [-3, 3, -3] }, transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } },
  fly: { animate: { x: [-80, 80], y: [10, -40, 10] }, transition: { duration: 2.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }, sky: true },
  dance: { animate: { rotate: [-15, 15], y: [0, -12, 0] }, transition: { duration: 0.5, repeat: Infinity, repeatType: 'mirror' } },
  sing: { animate: { scale: [1, 1.1, 1] }, transition: { duration: 0.7, repeat: Infinity } },
  drink: { animate: { rotate: [0, -35, -35, 0] }, transition: { duration: 1.6, repeat: Infinity, times: [0, 0.3, 0.7, 1] } },
  read: { animate: { rotateY: [0, 20, 0], y: [0, -4, 0] }, transition: { duration: 1.8, repeat: Infinity } },
  bounce: { animate: { y: [0, -16, 0], scale: [1, 1.05, 1] }, transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } },
  wiggle: { animate: { rotate: [-10, 10] }, transition: { duration: 0.35, repeat: Infinity, repeatType: 'mirror' } },
  brush: { animate: { x: [-18, 18], rotate: [-12, 12] }, transition: { duration: 0.3, repeat: Infinity, repeatType: 'mirror' } },
  climb: { animate: { y: [50, -50], x: [-6, 6, -6] }, transition: { duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }, wall: true },
}

export default function VerbScene({ emoji, anim, prop, size = 96 }) {
  const a = ANIMS[anim] ?? ANIMS.eat
  return (
    <div className={`scene ${a.water ? 'scene-water' : ''} ${a.sky ? 'scene-sky' : ''} ${a.wall ? 'scene-wall' : ''}`}>
      <motion.div className="scene-actor" style={{ fontSize: size }} animate={a.animate} transition={a.transition}>
        {emoji}
      </motion.div>
      {prop && (
        <motion.div
          className="scene-prop"
          animate={{ y: [0, -30], opacity: [0, 1, 0], x: [0, 20] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          {prop}
        </motion.div>
      )}
    </div>
  )
}

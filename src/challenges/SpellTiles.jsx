import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import Pic from '../components/Pic'

const EXTRA = 'abcdefghijklmnoprstuwy'

// Tap letters to spell the word. Two extra letters make it a little harder.
export default function SpellTiles({ item, onResult }) {
  const word = item.en
  const tiles = useMemo(() => {
    const extras = shuffle(EXTRA.split('').filter((c) => !word.includes(c))).slice(0, 2)
    return shuffle([...word.split(''), ...extras]).map((ch, i) => ({ ch, id: i }))
  }, [word])
  const [picked, setPicked] = useState([]) // tile ids
  const [result, setResult] = useState(null)

  const typed = picked.map((id) => tiles[id].ch).join('')

  const tap = (t) => {
    if (result || picked.includes(t.id)) return
    sfx.tap()
    const next = [...picked, t.id]
    setPicked(next)
    if (next.length === word.length) {
      const attempt = next.map((id) => tiles[id].ch).join('')
      const ok = attempt === word
      setResult(ok ? 'right' : 'wrong')
      if (ok) sfx.correct()
      else sfx.wrong()
      speak(word)
      onResult(ok, word)
    }
  }
  const undo = () => !result && setPicked(picked.slice(0, -1))

  return (
    <div className="challenge">
      <h2 className="prompt">Como se escreve em inglês?</h2>
      <motion.div className="big-pic" initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -5, 5, 0] }} transition={{ type: 'spring' }}>
        <Pic value={item.emoji} className="big-pic-inner" />
      </motion.div>
      <p className="hint">({item.pt})</p>
      <motion.div className={`slots ${result ?? ''}`} animate={result === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        {word.split('').map((_, i) => (
          <div key={i} className="slot">
            <AnimatePresence>
              {typed[i] && (
                <motion.span initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
                  {typed[i]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </motion.div>
      <div className="tiles">
        {tiles.map((t) => (
          <motion.button
            key={t.id}
            className={`tile ${picked.includes(t.id) ? 'used' : ''}`}
            whileTap={{ scale: 0.85 }}
            whileHover={{ y: -4 }}
            onClick={() => tap(t)}
          >
            {t.ch}
          </motion.button>
        ))}
        <motion.button className="tile tile-undo" whileTap={{ scale: 0.85 }} onClick={undo} aria-label="Apagar">
          ⌫
        </motion.button>
      </div>
    </div>
  )
}

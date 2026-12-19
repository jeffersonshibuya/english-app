import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SpeakButtons from '../components/SpeakButtons'
import Pic from '../components/Pic'
import { PATTERNS } from '../data/phonics'
import { sfx } from '../lib/sfx'
import { shuffle } from '../lib/util'

// Hear the word and pick the letters that make the missing sound.
export default function Phonics({ item, onResult }) {
  const options = useMemo(() => shuffle([item.pat, ...shuffle(Object.keys(PATTERNS).filter((k) => k !== item.pat)).slice(0, 2)]), [item])
  const [chosen, setChosen] = useState(null)
  const at = item.en.indexOf(item.pat)
  const before = item.en.slice(0, at)
  const after = item.en.slice(at + item.pat.length)
  const done = chosen !== null
  const choose = (o) => {
    if (done) return
    setChosen(o)
    const ok = o === item.pat
    if (ok) sfx.correct()
    else sfx.wrong()
    onResult(ok, item.en)
  }
  return (
    <div className="challenge">
      <h2 className="prompt">Que letras fazem o som que falta?</h2>
      <Pic value={item.emoji} className="pic big-pic" />
      <SpeakButtons text={item.en} />
      <div className="phonics-word">
        {before}
        <span className={`phonics-gap ${done ? (chosen === item.pat ? 'right' : 'wrong') : ''}`}>{done ? item.pat : '\u00a0\u00a0\u00a0'}</span>
        {after}
      </div>
      <div className="phonics-options">
        {options.map((o) => (
          <motion.button key={o} className={`card phonics-opt ${done ? (o === item.pat ? 'right' : o === chosen ? 'wrong' : 'dim') : ''}`} whileTap={!done ? { scale: 0.9 } : {}} onClick={() => choose(o)}>
            <b>{o}</b>
            <small>{PATTERNS[o].tip}</small>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

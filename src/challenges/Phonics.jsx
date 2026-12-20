import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import AskCard, { AskWork } from '../components/AskCard'
import { PATTERNS } from '../data/phonics'
import { sfx } from '../lib/sfx'
import { shuffle } from '../lib/util'

// Hear the word and pick the letters that make the missing sound.
export default function Phonics({ item, onResult }) {
  const options = useMemo(() => shuffle([item.pat, ...shuffle(Object.keys(PATTERNS).filter((k) => k !== item.pat)).slice(0, 3)]), [item])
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
      <h2 className="prompt left">Que letras fazem o som que falta?</h2>
      <AskCard pic={item.emoji} label="Ouça a palavra" say={item.en}>
      <div className="phonics-word">
        {before}
        <span className={`phonics-gap ${done ? (chosen === item.pat ? 'right' : 'wrong') : ''}`}>{done ? item.pat : '\u00a0\u00a0\u00a0'}</span>
        {after}
      </div>
      </AskCard>
      <AskWork label="Escolha o som">
      <div className="phonics-options">
        {options.map((o) => (
          <motion.button key={o} className={`card phonics-opt ${done ? (o === item.pat ? 'right' : o === chosen ? 'wrong' : 'dim') : ''}`} whileTap={!done ? { scale: 0.9 } : {}} onClick={() => choose(o)}>
            <b>{o}</b>
            <small>{PATTERNS[o].tip}</small>
          </motion.button>
        ))}
      </div>
      </AskWork>
    </div>
  )
}

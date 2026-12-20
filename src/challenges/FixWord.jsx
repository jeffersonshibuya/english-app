import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Pic from '../components/Pic'
import LetterCounter, { letters } from '../components/LetterCounter'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const VOWELS = 'aeiou'
// Make one believable spelling mistake.
export function misspell(word) {
  const w = word.toLowerCase()
  const tries = [
    () => { // swap two neighbor letters
      const i = 1 + Math.floor(Math.random() * (w.length - 2))
      return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2)
    },
    () => { // change a vowel
      const idx = [...w].map((c, i) => (VOWELS.includes(c) ? i : -1)).filter((i) => i >= 0)
      if (!idx.length) return w
      const i = idx[Math.floor(Math.random() * idx.length)]
      const other = VOWELS.replace(w[i], '')
      return w.slice(0, i) + other[Math.floor(Math.random() * other.length)] + w.slice(i + 1)
    },
    () => { // drop a letter
      const i = 1 + Math.floor(Math.random() * (w.length - 1))
      return w.slice(0, i) + w.slice(i + 1)
    },
    () => { // double a letter
      const i = 1 + Math.floor(Math.random() * (w.length - 1))
      return w.slice(0, i) + w[i] + w.slice(i)
    },
  ]
  for (let n = 0; n < 12; n++) {
    const out = tries[Math.floor(Math.random() * tries.length)]()
    if (out !== w && !out.includes('  ')) return out
  }
  return w + w[w.length - 1]
}

// See the picture and a word written wrong; write it the right way.
export default function FixWord({ item, onResult }) {
  const word = item.en
  const wrong = useMemo(() => misspell(word), [word])
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null)
  const input = useRef(null)
  useEffect(() => input.current?.focus(), [])

  const submit = (e) => {
    e.preventDefault()
    if (result || !value.trim()) return
    const ok = value.trim().toLowerCase() === word.toLowerCase()
    setResult(ok ? 'right' : 'wrong')
    if (ok) sfx.correct()
    else sfx.wrong()
    speak(word)
    onResult(ok, word)
  }

  return (
    <div className="challenge">
      <h2 className="prompt">Ache o erro! 🔍</h2>
      <motion.div className="big-pic" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
        <Pic value={item.emoji} className="big-pic-inner" />
      </motion.div>
      <motion.div className="wrong-word" initial={{ rotate: -3 }} animate={{ rotate: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 2 }}>
        {wrong}
      </motion.div>
      <p className="hint">Essa palavra está escrita errado. Escreva do jeito certo:</p>
      <LetterCounter typed={letters(value)} total={letters(word)} />
      <motion.form onSubmit={submit} className="type-form" animate={result === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        <input
          ref={input}
          className={`type-input ${result ?? ''}`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={24}
          disabled={!!result}
          placeholder="escreva certo..."
        />
        {!result && (
          <div className="check-bar">
            <button className="check-btn" disabled={!value.trim()}>Verificar</button>
          </div>
        )}
      </motion.form>
    </div>
  )
}

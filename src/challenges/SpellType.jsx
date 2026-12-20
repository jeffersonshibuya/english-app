import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SpeakButtons from '../components/SpeakButtons'
import { sfx } from '../lib/sfx'
import Pic from '../components/Pic'
import LetterCounter, { letters } from '../components/LetterCounter'

// Hear the word, see the picture, type it. First letter is shown as a hint.
export default function SpellType({ item, onResult }) {
  const word = item.en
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
    onResult(ok, word)
  }

  return (
    <div className="challenge">
      <h2 className="prompt">Ouça e escreva a palavra</h2>
      <motion.div className="big-pic" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
        <Pic value={item.emoji} className="big-pic-inner" />
      </motion.div>
      <SpeakButtons text={word} />
      <p className="hint">
        Começa com <b>{word[0]}</b> e tem {letters(word)} letras
      </p>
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
          maxLength={20}
          disabled={!!result}
          placeholder="digite aqui..."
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

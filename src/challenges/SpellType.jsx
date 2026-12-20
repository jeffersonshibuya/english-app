import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import AskCard, { AskWork } from '../components/AskCard'
import { sfx } from '../lib/sfx'
import LetterCounter, { letters } from '../components/LetterCounter'
import { useDifficulty } from '../lib/difficulty'

// Hear the word, see the picture, type it. First letter and size are shown as a hint
// only while the level allows it (difficulty.typeHint); the letter counter always stays.
export default function SpellType({ item, onResult }) {
  const word = item.en
  const { typeHint } = useDifficulty()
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
      <h2 className="prompt left">Ouça e escreva a palavra</h2>
      <AskCard pic={item.emoji} label="Em português" title={item.pt} say={word}
        sub={typeHint ? <>Começa com <b>{word[0]}</b> · {letters(word)} letras</> : null} />
      <AskWork>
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
      </AskWork>
    </div>
  )
}

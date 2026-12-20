import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import AskCard, { AskWork, HintButton } from '../components/AskCard'
import { usePtHint } from '../lib/difficulty'
import { sfx } from '../lib/sfx'
import LetterCounter, { wordCount } from '../components/LetterCounter'

// Words are compared without caring about capitals or punctuation.
const norm = (t) => t.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean)

// Hear a whole sentence and write it.
export default function Dictation({ item, onResult }) {
  const target = item.words.join(' ')
  const [value, setValue] = useState('')
  const [result, setResult] = useState(null) // per-word marks after checking
  const input = useRef(null)
  const pt = usePtHint(target) // the audio is the prompt; the Portuguese is help (difficulty.ptHint)
  useEffect(() => input.current?.focus(), [])

  const submit = (e) => {
    e.preventDefault()
    if (result || !value.trim()) return
    const want = norm(target)
    const got = norm(value)
    const marks = want.map((w, i) => ({ w, ok: got[i] === w }))
    const ok = marks.every((m) => m.ok) && got.length === want.length
    setResult(marks)
    if (ok) sfx.correct()
    else {
      sfx.wrong()
      pt.miss()
    }
    onResult(ok, target)
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Ditado: ouça e escreva a frase</h2>
      <AskCard media={<span className="ask-pic ask-emoji" aria-hidden="true">🎧</span>} label={pt.show ? 'Em português' : 'Ditado'} title={pt.show ? `“${item.pt}”` : 'Ouça e escreva a frase'} titleClass={pt.show ? 'ask-sentence' : ''}
        sub={`${item.words.length} palavras em inglês`} say={target} actions={!pt.show && <HintButton onClick={pt.reveal} />} />
      <AskWork>
      <LetterCounter typed={wordCount(value)} total={item.words.length} unit="palavras" />
      <motion.form onSubmit={submit} className="type-form" animate={result && !result.every((m) => m.ok) ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        <input
          ref={input}
          className="type-input dictation-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={80}
          disabled={!!result}
          placeholder="escreva a frase..."
        />
        {!result && (
          <div className="check-bar">
            <button className="check-btn" disabled={!value.trim()}>Verificar</button>
          </div>
        )}
      </motion.form>
      {result && (
        <div className="dictation-marks">
          {result.map((m, i) => (
            <motion.span key={i} className={m.ok ? 'ok' : 'bad'} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08 }}>
              {item.words[i]}
            </motion.span>
          ))}
        </div>
      )}
      </AskWork>
    </div>
  )
}

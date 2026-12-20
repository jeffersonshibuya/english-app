import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import AskCard, { AskWork, HintButton } from '../components/AskCard'
import { useDifficulty, usePtHint, lookAlike } from '../lib/difficulty'
import LetterCounter, { letters } from '../components/LetterCounter'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const VOWELS = 'aeiou'
const at = (n) => Math.floor(Math.random() * n)

// Make one believable spelling mistake.
// similar (difficulty): harder mistakes that keep the size of the word (swapped letters, a vowel or a
// look-alike consonant), so the letter counter doesn't give them away. Otherwise a letter is missing,
// doubled or a vowel is wrong: easier to see.
export function misspell(word, similar = false) {
  const w = word.toLowerCase()
  const swap = () => { // swap two neighbor letters
    const i = 1 + at(w.length - 2)
    return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2)
  }
  const vowel = () => { // change a vowel
    const idx = [...w].map((c, i) => (VOWELS.includes(c) ? i : -1)).filter((i) => i >= 0)
    if (!idx.length) return w
    const i = idx[at(idx.length)]
    const other = VOWELS.replace(w[i], '')
    return w.slice(0, i) + other[at(other.length)] + w.slice(i + 1)
  }
  const near = () => { // a consonant that sounds or looks alike
    const idx = [...w].map((c, i) => (i > 0 && !VOWELS.includes(c) && lookAlike(c) ? i : -1)).filter((i) => i >= 0)
    if (!idx.length) return w
    const i = idx[at(idx.length)]
    const opts = lookAlike(w[i])
    return w.slice(0, i) + opts[at(opts.length)] + w.slice(i + 1)
  }
  const drop = () => { // drop a letter
    const i = 1 + at(w.length - 1)
    return w.slice(0, i) + w.slice(i + 1)
  }
  const double = () => { // double a letter
    const i = 1 + at(w.length - 1)
    return w.slice(0, i) + w[i] + w.slice(i)
  }
  const tries = similar ? [swap, vowel, near] : [drop, double, vowel]
  for (let n = 0; n < 12; n++) {
    const out = tries[at(tries.length)]()
    if (out !== w && !out.includes('  ')) return out
  }
  return w + w[w.length - 1]
}

// See the picture and a word written wrong; write it the right way.
export default function FixWord({ item, onResult }) {
  const word = item.en
  const { similar } = useDifficulty()
  const wrong = useMemo(() => misspell(word, similar), [word, similar])
  const pt = usePtHint(word) // the picture is the prompt; the Portuguese is help (difficulty.ptHint)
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
    else {
      sfx.wrong()
      pt.miss()
    }
    speak(word)
    onResult(ok, word)
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Ache o erro! 🔍</h2>
      <AskCard pic={item.emoji} label="Está escrito errado" title={wrong} titleClass="ask-wrong" sub={pt.show ? `Em português: ${item.pt}` : null}
        actions={!pt.show && <HintButton onClick={pt.reveal} />} />
      <AskWork label="Escreva do jeito certo">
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
      </AskWork>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import SpeakButtons from '../components/SpeakButtons'
import Pic from '../components/Pic'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { sample } from '../lib/util'
import { BEE_STEPS } from '../data/arcade'
import './arcade.css'

const LIVES = 3
const norm = (s) => s.trim().toLowerCase()

// Letter by letter: which letters of the answer were right, wrong or missing.
function letterDiff(word, typed) {
  const t = norm(typed)
  const target = word.toLowerCase()
  const answer = [...word].map((ch, i) => ({ ch, st: t[i] === target[i] ? 'ok' : t[i] === undefined ? 'miss' : 'bad' }))
  const mine = [...t].map((ch, i) => ({ ch, st: ch === target[i] ? 'ok' : 'bad' }))
  return { answer, mine }
}

// Spelling bee: hear the word, write it, climb one step per right word. Three lives.
export default function SpellingBee({ onResult, extra }) {
  const [best, setBest] = useState(() => extra?.records?.spellbee?.best ?? 0)
  const [record, setRecord] = useState(false) // this round beat the record
  const [step, setStep] = useState(0) // words right so far = current step
  const [lives, setLives] = useState(LIVES)
  const [word, setWord] = useState(() => sample(BEE_STEPS[0].words))
  const [value, setValue] = useState('')
  const [check, setCheck] = useState(null) // { ok, diff }
  const [over, setOver] = useState(false)
  const [round, setRound] = useState(0)
  const used = useRef(new Set())
  const input = useRef(null)
  const level = BEE_STEPS[Math.min(step, BEE_STEPS.length - 1)]
  const top = step >= BEE_STEPS.length

  useEffect(() => {
    if (!check && !over) input.current?.focus()
  }, [check, over, word])

  const nextWord = (s) => {
    const pool = BEE_STEPS[Math.min(s, BEE_STEPS.length - 1)].words
    const fresh = pool.filter((x) => !used.current.has(x.en))
    const w = sample(fresh.length ? fresh : pool)
    used.current.add(w.en)
    setWord(w)
    setValue('')
    setCheck(null)
  }

  const finish = (reached) => {
    setOver(true)
    setRecord(reached > best)
    if (reached > best) {
      extra?.save?.('spellbee', reached)
      setBest(reached)
    }
    if (reached >= BEE_STEPS.length || reached > best) confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } })
    if (reached >= 3) sfx.win()
  }

  const submit = (e) => {
    e.preventDefault()
    if (check || !value.trim()) return
    if (norm(value) === norm(word.en)) {
      sfx.correct()
      speak(word.en)
      const s = step + 1
      setCheck({ ok: true })
      setStep(s)
      setTimeout(() => (s >= BEE_STEPS.length ? finish(s) : nextWord(s)), 900)
    } else {
      sfx.wrong()
      setLives((l) => l - 1)
      setCheck({ ok: false, diff: letterDiff(word.en, value) })
    }
  }

  const afterMistake = () => (lives <= 0 ? finish(step) : nextWord(step))

  const restart = () => {
    used.current = new Set()
    setStep(0)
    setLives(LIVES)
    setOver(false)
    setRecord(false)
    setRound((r) => r + 1)
    nextWord(0)
  }

  if (over) {
    return (
      <div className="challenge arcade">
        <h2 className="prompt">{top ? '🏆 Campeão da soletração!' : '🐝 Fim da rodada'}</h2>
        <motion.div className="arcade-end" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <span className="arcade-big">{top ? '🏆' : record ? '🥇' : '🐝'}</span>
          <b>Você subiu {step} {step === 1 ? 'degrau' : 'degraus'}!</b>
          <small>{record ? 'Novo recorde! 🎉' : `Seu recorde: ${best} degraus`}</small>
          <div className="row">
            <button className="btn btn-ghost dark-ghost" onClick={restart}>Jogar de novo</button>
            <button className="btn btn-primary" onClick={() => onResult(true, `${step} degraus`)}>Terminar</button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="challenge arcade">
      <h2 className="prompt">🐝 Soletração</h2>
      <div className="bee-top">
        <span className="bee-lives" aria-label={`${lives} vidas`}>
          {Array.from({ length: LIVES }, (_, i) => (
            <motion.span key={`${round}-${i}`} animate={i >= lives ? { scale: [1, 1.4, 0.9], opacity: 0.35 } : { scale: 1, opacity: 1 }}>
              {i < lives ? '❤️' : '🤍'}
            </motion.span>
          ))}
        </span>
        <span className="bee-best">Recorde: {best}</span>
      </div>
      <div className="bee-ladder" aria-label={`Degrau ${step + 1} de ${BEE_STEPS.length}`}>
        {BEE_STEPS.map((s, i) => (
          <div key={s.title} className={`bee-step ${i < step ? 'done' : i === step ? 'now' : ''} ${i + 1 === best ? 'best' : ''}`} title={s.title}>
            {i === step ? (
              <motion.span key={step} initial={{ y: 14, scale: 0.5 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>🐝</motion.span>
            ) : i < step ? '✓' : i + 1}
          </div>
        ))}
        <div className={`bee-step trophy ${top ? 'done' : ''}`}>🏆</div>
      </div>
      <p className="bee-level">
        <b>Degrau {Math.min(step + 1, BEE_STEPS.length)}: {level.title}</b>
        {level.tip && <small>{level.tip}</small>}
      </p>

      <div className="bee-word">
        <Pic value={word.emoji} className="bee-pic" />
        <small>{word.pt}</small>
      </div>
      <SpeakButtons text={word.en} />

      <motion.form onSubmit={submit} className="type-form" animate={check && !check.ok ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
        <input
          ref={input}
          className={`type-input ${check ? (check.ok ? 'right' : 'wrong') : ''}`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          maxLength={20}
          disabled={!!check}
          placeholder="escreva o que ouviu..."
          aria-label="Escreva a palavra"
        />
        <motion.button className="check-btn inline" whileTap={{ scale: 0.96 }} disabled={!!check || !value.trim()}>
          Verificar
        </motion.button>
      </motion.form>

      <AnimatePresence>
        {check && !check.ok && (
          <motion.div className="bee-diff" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>
            <small>Você escreveu:</small>
            <div className="bee-tiles">
              {check.diff.mine.map((l, i) => <span key={i} className={`bee-tile ${l.st}`}>{l.ch}</span>)}
            </div>
            <small>O certo é:</small>
            <div className="bee-tiles">
              {check.diff.answer.map((l, i) => <span key={i} className={`bee-tile ${l.st === 'ok' ? 'ok' : 'fix'}`}>{l.ch}</span>)}
            </div>
            <small className="bee-legend">As letras em amarelo são onde estava diferente.</small>
            <button className="btn btn-primary" onClick={afterMistake} autoFocus>
              {lives <= 0 ? 'Ver resultado' : 'Próxima palavra ➜'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

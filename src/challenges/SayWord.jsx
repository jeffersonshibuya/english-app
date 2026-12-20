import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import AskCard, { AskWork, HintButton } from '../components/AskCard'
import { usePtHint } from '../lib/difficulty'
import { sfx } from '../lib/sfx'

const SR = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null
export const canListen = () => !!SR

const norm = (t) => t.toLowerCase().replace(/[^a-z' ]/g, '').trim()
function close(a, b) {
  if (a === b || a.includes(b)) return true
  if (b.length < 4 || Math.abs(a.length - b.length) > 1) return false
  // one letter different is fine: kids' voices are hard to recognize
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)
}

// Say the word into the microphone. A bonus: never counts as a mistake.
export default function SayWord({ item, onResult }) {
  const pt = usePtHint(item.en) // meaning under the word (difficulty.ptHint)
  const [state, setState] = useState('idle') // idle | listening | heard | ok
  const [heard, setHeard] = useState('')
  const [tries, setTries] = useState(0)
  const rec = useRef(null)
  const target = norm(item.en)

  const listen = () => {
    if (!SR || state === 'listening') return
    const r = new SR()
    r.lang = 'en-US'
    r.interimResults = false
    r.maxAlternatives = 5
    r.onresult = (e) => {
      const alts = Array.from(e.results[0]).map((a) => norm(a.transcript))
      if (alts.some((a) => close(a, target))) {
        setState('ok')
        sfx.correct()
        setTimeout(() => onResult(true, item.en), 600)
      } else {
        setHeard(alts[0] || '...')
        setTries((t) => t + 1)
        setState('heard')
      }
    }
    r.onerror = () => setState('idle')
    r.onend = () => setState((s) => (s === 'listening' ? 'idle' : s))
    rec.current = r
    setState('listening')
    r.start()
  }

  return (
    <div className="challenge">
      <h2 className="prompt left">Fale em inglês!</h2>
      <AskCard pic={item.emoji} label="Fale em voz alta" title={item.en} sub={pt.show ? item.pt : null} say={item.en}
        actions={!pt.show && <HintButton onClick={pt.reveal} />} />
      <AskWork label="Sua vez de falar">
      <motion.button className={`mic-btn ${state}`} whileTap={{ scale: 0.9 }} onClick={listen} animate={state === 'listening' ? { scale: [1, 1.12, 1] } : {}} transition={{ repeat: state === 'listening' ? Infinity : 0, duration: 1 }}>
        {state === 'ok' ? '✅' : '🎤'}
      </motion.button>
      <p className="say-help">
        {state === 'listening' ? 'Estou ouvindo...' : state === 'ok' ? 'Muito bem!' : state === 'heard' ? `Eu ouvi "${heard}". Ouça e tente de novo!` : 'Toque no microfone e fale a palavra.'}
      </p>
      {tries >= 2 && state !== 'ok' && (
        <button className="btn btn-ghost" onClick={() => onResult(true, item.en, { silent: true })}>Pular ➜</button>
      )}
      </AskWork>
    </div>
  )
}

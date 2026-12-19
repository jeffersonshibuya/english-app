// "Explorar em 3D": the child is inside a room and names the objects (writing) or finds them (listening).
// Loaded only when opened (React.lazy), so the rest of the game stays small and fast.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import Scene from './Scene'
import { ROOMS } from './rooms'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { INDEX } from '../data/worlds'
import './explore3d.css'

const norm = (s) => s.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim()
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

export default function Explore3D({ onBack, onFinish }) {
  const [room, setRoom] = useState(null)
  const [mode, setMode] = useState('name') // name: write the word · find: hear and tap
  if (!webglOk())
    return (
      <div className="x3d-pick">
        <Header title="🏠 Explorar em 3D" onBack={onBack} />
        <p className="x3d-note">Este aparelho não consegue mostrar ambientes 3D. Tente em outro aparelho ou navegador.</p>
      </div>
    )
  if (!room)
    return (
      <div className="x3d-pick">
        <Header title="🏠 Explorar em 3D" onBack={onBack} />
        <p className="x3d-note">Entre num lugar e descubra o nome das coisas em inglês.</p>
        <div className="x3d-modes" role="radiogroup" aria-label="Como jogar">
          <button role="radio" aria-checked={mode === 'name'} className={mode === 'name' ? 'on' : ''} onClick={() => setMode('name')}>
            ✍️ <b>Escrever o nome</b>
            <small>Toque num objeto e escreva como se diz em inglês</small>
          </button>
          <button role="radio" aria-checked={mode === 'find'} className={mode === 'find' ? 'on' : ''} onClick={() => setMode('find')}>
            👂 <b>Ache o objeto</b>
            <small>Ouça a palavra e toque no objeto certo</small>
          </button>
        </div>
        <div className="x3d-rooms">
          {ROOMS.map((r, i) => (
            <motion.button key={r.id} className="x3d-room" style={{ '--c': r.wall }} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }} whileTap={{ scale: 0.95 }} onClick={() => setRoom(r)}>
              <span>{r.emoji}</span>
              <b>{r.name}</b>
              <small>{r.items.length} objetos</small>
            </motion.button>
          ))}
        </div>
      </div>
    )
  return <Room key={room.id + mode} room={room} mode={mode} onBack={() => setRoom(null)} onFinish={onFinish} />
}

function Header({ title, onBack, children }) {
  return (
    <div className="x3d-head">
      <button className="icon-btn" onClick={onBack} aria-label="Voltar">✕</button>
      <h1>{title}</h1>
      {children}
    </div>
  )
}

function Room({ room, mode, onBack, onFinish }) {
  const total = room.items.length
  const [named, setNamed] = useState({}) // word -> true (got it) | 'shown' (answer shown)
  const [selected, setSelected] = useState(null)
  const [wrong, setWrong] = useState(null)
  const [errors, setErrors] = useState(0)
  const [missed, setMissed] = useState([])
  const [toast, setToast] = useState(null)
  const [order] = useState(() => shuffle(room.items.map((i) => i.word)))
  const portrait = typeof window !== 'undefined' && window.innerWidth < window.innerHeight
  const target = mode === 'find' ? order.find((w) => !named[w]) : null
  const count = Object.keys(named).length
  const done = count >= total
  const timers = useRef([])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // In "find" mode, say the next word.
  useEffect(() => {
    if (target) later(() => speak(target), 500)
  }, [target]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!done) return
    sfx.win()
    confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 } })
    const got = Object.keys(named).filter((w) => named[w] === true)
    later(() => onFinish({ errors, missed: missed.filter((w) => INDEX[w]), hits: got.filter((w) => INDEX[w] && !missed.includes(w)) }), 1800)
  }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  const flashWrong = (w) => {
    setWrong(w)
    later(() => setWrong(null), 450)
  }
  const miss = (w) => {
    setErrors((e) => e + 1)
    setMissed((m) => (m.includes(w) ? m : [...m, w]))
  }
  const got = (w, how = true) => {
    setNamed((n) => ({ ...n, [w]: how }))
    if (how === true) {
      sfx.correct()
      confetti({ particleCount: 40, spread: 50, startVelocity: 25, origin: { y: 0.55 } })
    }
  }

  const pick = (item) => {
    if (done) return
    sfx.tap()
    if (mode === 'name') {
      if (named[item.word]) {
        speak(item.word)
        setToast(`${item.word} = ${item.pt}`)
        later(() => setToast(null), 1600)
        return
      }
      setSelected(item.word)
      speak(item.word)
      return
    }
    // find mode
    if (item.word === target) {
      got(item.word)
      setSelected(item.word)
      later(() => setSelected(null), 700)
    } else {
      miss(target)
      sfx.wrong()
      flashWrong(item.word)
      setToast(`Esse é: ${item.word} (${item.pt})`)
      later(() => setToast(null), 1600)
    }
  }

  const item = room.items.find((i) => i.word === selected)
  return (
    <div className="x3d-room-view">
      <Header title={`${room.emoji} ${room.name}`} onBack={onBack}>
        <div className="x3d-progress" aria-label={`${count} de ${total} objetos`}>
          <span style={{ width: `${(count / total) * 100}%` }} />
          <b>{count}/{total} {mode === 'name' ? 'nomeados' : 'achados'}</b>
        </div>
      </Header>
      <div className="x3d-canvas">
        <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, portrait ? 3.7 : 3.3, portrait ? 5.4 : 5.6], fov: portrait ? 70 : 50 }} gl={{ antialias: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => mode === 'name' && setSelected(null)}>
          <Suspense fallback={null}>
            <Scene room={room} named={named} selected={selected} wrong={wrong} onPick={pick} portrait={portrait} />
          </Suspense>
        </Canvas>
        {count === 0 && !selected && <div className="x3d-hint">👆 Arraste para olhar em volta · toque num objeto</div>}
        <AnimatePresence>{toast && <motion.div className="x3d-toast" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>{toast}</motion.div>}</AnimatePresence>
      </div>
      <AnimatePresence>
        {mode === 'name' && item && !named[item.word] && (
          <NameSheet key={item.word} item={item} onClose={() => setSelected(null)}
            onRight={() => { got(item.word); later(() => setSelected(null), 600) }}
            onWrong={() => { miss(item.word); sfx.wrong(); flashWrong(item.word) }}
            onShow={() => { miss(item.word); got(item.word, 'shown'); later(() => setSelected(null), 1400) }} />
        )}
        {mode === 'find' && target && !done && (
          <FindBar key={target} word={target} pt={room.items.find((i) => i.word === target).pt}
            onSkip={() => { miss(target); setSelected(target); got(target, 'shown'); setToast(`Era: ${target}`); later(() => { setSelected(null); setToast(null) }, 1500) }} />
        )}
        {done && (
          <motion.div className="x3d-sheet x3d-done" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <b>🎉 Você {mode === 'name' ? 'nomeou' : 'achou'} tudo no {room.name.toLowerCase()}!</b>
            <small>{errors === 0 ? 'Sem nenhum erro!' : `${errors} ${errors === 1 ? 'erro' : 'erros'} no caminho`}</small>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function NameSheet({ item, onClose, onRight, onWrong, onShow }) {
  const [text, setText] = useState('')
  const [tries, setTries] = useState(0)
  const [ok, setOk] = useState(false)
  const [shake, setShake] = useState(0)
  const answer = item.word
  const hint = () => {
    // reveal the next correct letter
    const n = norm(text)
    let i = 0
    while (i < n.length && n[i] === answer[i]) i++
    setText(answer.slice(0, Math.min(answer.length, i + 1)))
  }
  const check = (e) => {
    e.preventDefault()
    if (!text.trim() || ok) return
    if (norm(text) === answer) {
      setOk(true)
      onRight()
    } else {
      setTries((t) => t + 1)
      setShake((s) => s + 1)
      onWrong()
    }
  }
  const letters = useMemo(() => answer.split(''), [answer])
  return (
    <motion.form className={`x3d-sheet ${ok ? 'ok' : ''}`} onSubmit={check} initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }}>
      <div className="x3d-sheet-top">
        <button type="button" className="x3d-say" onClick={() => speak(item.word)} aria-label="Ouvir de novo">🔊</button>
        <div>
          <b>Como se diz em inglês?</b>
          <small>em português: {item.pt}</small>
        </div>
        <button type="button" className="x3d-close" onClick={onClose} aria-label="Fechar">✕</button>
      </div>
      <div className="x3d-slots" aria-hidden>
        {letters.map((c, i) => (
          <span key={i} className={c === ' ' ? 'gap' : ''}>{c === ' ' ? '' : norm(text)[i] ?? ''}</span>
        ))}
      </div>
      <motion.input key={shake} animate={shake ? { x: [0, -10, 10, -6, 6, 0] } : {}} className="type-input x3d-input" value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Escreva aqui" autoFocus autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} aria-label="Nome do objeto em inglês" />
      {tries > 0 && !ok && <p className="x3d-msg">Quase! Ouça de novo e tente outra vez.</p>}
      {ok && <p className="x3d-msg good">Isso! {item.word} ✓</p>}
      <div className="x3d-actions">
        <button type="button" className="btn btn-light" onClick={hint} disabled={ok}>💡 Dica</button>
        {tries >= 2 && !ok && <button type="button" className="btn btn-light" onClick={() => { setText(answer); setOk(true); onShow() }}>👀 Mostrar</button>}
        <button className="btn btn-primary" disabled={!text.trim() || ok}>Confirmar</button>
      </div>
    </motion.form>
  )
}

function FindBar({ word, pt, onSkip }) {
  const [help, setHelp] = useState(false)
  return (
    <motion.div className="x3d-sheet x3d-find" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}>
      <button type="button" className="x3d-say" onClick={() => speak(word)} aria-label="Ouvir a palavra">🔊</button>
      <div>
        <b>Ouça e toque no objeto</b>
        <small>{help ? `${word} · ${pt}` : 'Toque no 🔊 para ouvir de novo'}</small>
      </div>
      {help ? <button type="button" className="btn btn-light" onClick={onSkip}>Pular</button> : <button type="button" className="btn btn-light" onClick={() => setHelp(true)}>💡</button>}
    </motion.div>
  )
}

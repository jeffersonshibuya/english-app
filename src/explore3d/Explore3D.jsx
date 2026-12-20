// "Explorar em 3D": a room like a dollhouse. The child finds objects from a list, names them (writing)
// or finds the one that was said (listening). Objects not found yet are grey; found ones get their colors.
// Loaded only when opened (React.lazy), so the rest of the game stays small and fast.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import Scene from './Scene'
import { ROOMS } from './rooms'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { INDEX } from '../data/levels/index.js'
import './explore3d.css'

const norm = (s) => s.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim()
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5)
const LIST_SIZE = 8

const MODES = [
  { id: 'list', icon: '🔎', title: 'Encontre os objetos', desc: 'Gire e aproxime a casinha e ache as coisas da lista' },
  { id: 'name', icon: '✍️', title: 'Escrever o nome', desc: 'Toque num objeto e escreva como se diz em inglês' },
  { id: 'find', icon: '👂', title: 'Ache o objeto', desc: 'Ouça a palavra e toque no objeto certo' },
]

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
  const [mode, setMode] = useState('list') // list: find the words of a list · name: write the word · find: hear and tap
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
          {MODES.map((m) => (
            <button key={m.id} role="radio" aria-checked={mode === m.id} className={mode === m.id ? 'on' : ''} onClick={() => setMode(m.id)}>
              {m.icon} <b>{m.title}</b>
              <small>{m.desc}</small>
            </button>
          ))}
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
  const isList = mode === 'list'
  const [list] = useState(() => (isList ? shuffle(room.items.map((i) => i.word)).slice(0, Math.min(LIST_SIZE, room.items.length)) : null))
  const goals = isList ? list : room.items.map((i) => i.word)
  const total = goals.length
  const [named, setNamed] = useState({}) // word -> true (got it) | 'shown' (answer shown)
  const [selected, setSelected] = useState(null)
  const [wrong, setWrong] = useState(null)
  const [errors, setErrors] = useState(0)
  const [hints, setHints] = useState(0)
  const [missed, setMissed] = useState([])
  const [toast, setToast] = useState(null)
  const [pulse, setPulse] = useState([])
  const [resetKey, setResetKey] = useState(0)
  const [order] = useState(() => shuffle(room.items.map((i) => i.word)))
  const target = mode === 'find' ? order.find((w) => !named[w]) : null
  const count = goals.filter((w) => named[w]).length
  const done = count >= total
  const timers = useRef([])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  // At the end every object gets its colors.
  const colored = done ? Object.fromEntries(room.items.map((i) => [i.word, true])) : named

  // In "find" mode, say the next word.
  useEffect(() => {
    if (target) later(() => speak(target), 500)
  }, [target]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!done) return
    sfx.win()
    confetti({ particleCount: 160, spread: 100, origin: { y: 0.6 } })
    const got = goals.filter((w) => named[w] === true)
    later(() => onFinish({ errors: errors + hints, missed: missed.filter((w) => INDEX[w]), hits: got.filter((w) => INDEX[w] && !missed.includes(w)) }), 2200)
  }, [done]) // eslint-disable-line react-hooks/exhaustive-deps

  const say = (text, ms = 1600) => {
    setToast(text)
    later(() => setToast(null), ms)
  }
  const flashWrong = (w) => {
    setWrong(w)
    later(() => setWrong(null), 450)
  }
  const miss = (w) => {
    setErrors((e) => e + 1)
    if (w) setMissed((m) => (m.includes(w) ? m : [...m, w]))
  }
  const got = (w, how = true) => {
    setNamed((n) => ({ ...n, [w]: how }))
    if (how === true) {
      sfx.correct()
      confetti({ particleCount: 40, spread: 50, startVelocity: 25, origin: { y: 0.55 } })
    }
  }
  const showPulse = (words) => {
    setPulse(words)
    later(() => setPulse([]), 2200)
  }
  // Show what is still missing (writing and listening modes): the grey objects bounce for 2 seconds.
  const showMissing = () => showPulse(goals.filter((w) => !named[w]))
  // List mode hint: one missing object bounces (costs a star).
  const hint = () => {
    const w = list.find((x) => !named[x])
    if (!w) return
    setHints((h) => h + 1)
    setMissed((m) => (m.includes(w) ? m : [...m, w]))
    showPulse([w])
  }

  const pick = (item) => {
    if (done) return
    sfx.tap()
    const w = item.word
    if (isList) {
      speak(w)
      if (named[w]) return say(`${w} ✓`)
      if (list.includes(w)) {
        got(w)
        return say(`✓ ${w}`, 1200)
      }
      miss(null)
      flashWrong(w)
      return say(`That's the ${w}. 🙂`)
    }
    if (mode === 'name') {
      if (named[w]) {
        speak(w)
        return say(`${w} = ${item.pt}`)
      }
      setSelected(w)
      speak(w)
      return
    }
    // find mode
    if (w === target) {
      got(w)
      setSelected(w)
      later(() => setSelected(null), 700)
    } else {
      miss(target)
      sfx.wrong()
      flashWrong(w)
      say(`Esse é: ${w} (${item.pt})`)
    }
  }

  // The part of the canvas the word list covers, so the camera frames the room in the rest.
  const wrapRef = useRef(null)
  const [inset, setInset] = useState({ right: 0, bottom: 0 })
  const listObs = useRef(null)
  const listRef = useCallback((el) => {
    listObs.current?.disconnect()
    if (!el) return setInset({ right: 0, bottom: 0 })
    const measure = () => {
      const c = wrapRef.current
      if (!c) return
      // offsets ignore the list's entrance animation (a transform)
      const side = el.offsetLeft > c.clientWidth / 2
      const next = side ? { right: c.clientWidth - el.offsetLeft, bottom: 0 } : { right: 0, bottom: c.clientHeight - el.offsetTop }
      setInset((p) => (p.right === next.right && p.bottom === next.bottom ? p : next))
    }
    listObs.current = new ResizeObserver(measure)
    listObs.current.observe(el)
    if (wrapRef.current) listObs.current.observe(wrapRef.current)
  }, [])

  const item = room.items.find((i) => i.word === selected)
  return (
    <div className="x3d-room-view">
      <Header title={`${room.emoji} ${room.name}`} onBack={onBack}>
        <div className="x3d-progress" aria-label={`${count} de ${total} objetos`}>
          <span style={{ width: `${(count / total) * 100}%` }} />
          <b>{count}/{total} {mode === 'name' ? 'nomeados' : 'achados'}</b>
        </div>
      </Header>
      <div ref={wrapRef} className={`x3d-canvas ${isList ? 'with-list' : ''}`}>
        <Canvas shadows dpr={[1, 1.75]} camera={{ position: [4, 12, 18], fov: 45 }} gl={{ antialias: true, powerPreference: 'high-performance' }}
          onPointerMissed={() => mode === 'name' && setSelected(null)}>
          <Suspense fallback={null}>
            <Scene room={room} colored={colored} tags={named} selected={selected} wrong={wrong} pulse={pulse} onPick={pick} resetKey={resetKey} inset={inset} />
          </Suspense>
        </Canvas>
        <div className="x3d-tools">
          <button type="button" onClick={() => setResetKey((k) => k + 1)} aria-label="Ver a casinha toda">🔄 Ver tudo</button>
          {!isList && !done && <button type="button" onClick={showMissing}>👀 Mostrar o que falta</button>}
        </div>
        {count === 0 && !selected && <div className="x3d-hint">👆 Arraste para girar · pinça ou rodinha para aproximar</div>}
        <AnimatePresence>{toast && <motion.div className="x3d-toast" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>{toast}</motion.div>}</AnimatePresence>
        {isList && !done && <FindList boxRef={listRef} words={list} named={named} onHint={hint} hints={hints} />}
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
            onSkip={() => { miss(target); setSelected(target); got(target, 'shown'); say(`Era: ${target}`, 1500); later(() => setSelected(null), 1500) }} />
        )}
        {done && (
          <motion.div className="x3d-sheet x3d-done" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <b>🎉 Você {mode === 'name' ? 'nomeou' : 'achou'} tudo no {room.name.toLowerCase()}!</b>
            <small>{errors + hints === 0 ? 'Sem nenhum erro!' : `${errors + hints} ${errors + hints === 1 ? 'erro ou dica' : 'erros ou dicas'} no caminho`}</small>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// The list of words to find (English only). Phones: a sheet at the bottom that can be closed; desktop: at the side.
function FindList({ boxRef, words, named, onHint, hints }) {
  const [open, setOpen] = useState(true)
  const left = words.filter((w) => !named[w]).length
  return (
    <motion.div ref={boxRef} className={`x3d-list ${open ? 'open' : ''}`} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
      <button type="button" className="x3d-list-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <b>🔎 Encontre {left ? `(${left})` : '✓'}</b>
        <span>{open ? '▾' : '▴'}</span>
      </button>
      {open && (
        <>
          <ul>
            {words.map((w) => (
              <li key={w} className={named[w] ? 'got' : ''}>
                <button type="button" className="x3d-list-say" onClick={() => speak(w)} aria-label={`Ouvir ${w}`}>🔊</button>
                <span>{w}</span>
                {named[w] && <em>✓</em>}
              </li>
            ))}
          </ul>
          <button type="button" className="x3d-list-hint" onClick={onHint} disabled={!left}>💡 Dica <small>(vale menos estrelas{hints ? ` · ${hints} usada${hints > 1 ? 's' : ''}` : ''})</small></button>
        </>
      )}
    </motion.div>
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

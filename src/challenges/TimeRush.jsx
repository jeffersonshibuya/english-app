import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import Pic from '../components/Pic'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork } from '../components/AskCard'
import { sample, shuffle } from '../lib/util'
import { CATEGORIES, RUSH_WORDS, RUSH_MODES, RUSH_SECONDS } from '../data/arcade'
import { useDifficulty } from '../lib/difficulty'
import './arcade.css'

const mult = (streak) => Math.min(5, 1 + Math.floor(streak / 3))
const recordKey = (mode) => `rush:${mode}`

// Where a dragged chip was let go: the drop zone under the finger (data-zone attribute).
function zoneAt(info) {
  const x = info.point.x - window.scrollX
  const y = info.point.y - window.scrollY
  const el = document.elementsFromPoint(x, y).find((n) => n.dataset?.zone !== undefined)
  return el?.dataset.zone ?? null
}

// Race against the clock: three game modes with drag and drop or taps, combos and a timer.
// The time comes from the level (difficulty.rushSeconds): less time in higher levels.
export default function TimeRush({ onResult, extra }) {
  const SECS = useDifficulty().rushSeconds ?? RUSH_SECONDS
  const [records, setRecords] = useState(() => extra?.records ?? {}) // updated locally when a record is beaten
  const [mode, setMode] = useState(null)
  const [phase, setPhase] = useState('menu') // menu | ready | play | over
  const [count, setCount] = useState(3)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [left, setLeft] = useState(SECS)
  const [pops, setPops] = useState([]) // floating "+20" texts
  const [newRecord, setNewRecord] = useState(false)
  const endAt = useRef(0)
  const best = mode ? (records[recordKey(mode)]?.best ?? 0) : 0

  // 3, 2, 1, go
  useEffect(() => {
    if (phase !== 'ready') return
    sfx.tap()
    const t = setTimeout(() => {
      if (count > 0) return setCount(count - 1)
      endAt.current = Date.now() + SECS * 1000
      setPhase('play')
    }, count > 0 ? 700 : 400)
    return () => clearTimeout(t)
  }, [phase, count, SECS])

  // time is up: keep the record
  const scoreRef = useRef(0)
  const gameOver = () => {
    const final = scoreRef.current
    setPhase('over')
    sfx.win()
    setNewRecord(final > best)
    if (final > best) {
      extra?.save?.(recordKey(mode), final)
      setRecords((r) => ({ ...r, [recordKey(mode)]: { best: final } }))
      if (final > 0) confetti({ particleCount: 180, spread: 100, origin: { y: 0.55 } })
    }
  }

  // the clock
  useEffect(() => {
    if (phase !== 'play') return
    const t = setInterval(() => {
      const s = Math.max(0, (endAt.current - Date.now()) / 1000)
      setLeft(s)
      if (s <= 0) {
        clearInterval(t)
        gameOver()
      }
    }, 100)
    return () => clearInterval(t)
  }, [phase]) // eslint-disable-line react-hooks/exhaustive-deps

  const start = (m) => {
    setMode(m)
    setScore(0)
    setStreak(0)
    setLeft(SECS)
    setCount(3)
    scoreRef.current = 0
    setPhase('ready')
  }

  const hit = useCallback(
    (word) => {
      sfx.correct()
      speak(word.en)
      const gain = 10 * mult(streak + 1)
      setStreak((s) => s + 1)
      scoreRef.current += gain
      setScore((s) => s + gain)
      const id = Math.random()
      setPops((p) => [...p, { id, text: `+${gain}` }])
      setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 800)
    },
    [streak]
  )
  const miss = useCallback(() => {
    sfx.wrong()
    setStreak(0)
    endAt.current -= 2000 // a wrong answer costs 2 seconds
    const id = Math.random()
    setPops((p) => [...p, { id, text: '-2s', bad: true }])
    setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 800)
  }, [])

  if (phase === 'menu') {
    return (
      <div className="challenge arcade">
        <h2 className="prompt left">⏱️ Corrida contra o tempo</h2>
        <AskCard media={<span className="ask-pic ask-emoji" aria-hidden="true">⏱️</span>} label="Corrida" title={`${SECS} segundos`} sub="Acertos seguidos multiplicam os pontos!" />
        <AskWork label="Escolha o modo">
        <div className="rush-modes">
          {RUSH_MODES.map((m, i) => (
            <motion.button key={m.id} className="rush-mode" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.08 }} whileTap={{ scale: 0.95 }} onClick={() => start(m.id)}>
              <span className="rush-mode-icon">{m.icon}</span>
              <span className="rush-mode-text">
                <b>{m.title}</b>
                <small>{m.desc}</small>
              </span>
              <span className="rush-mode-best">🏅 {records[recordKey(m.id)]?.best ?? 0}</span>
            </motion.button>
          ))}
        </div>
        </AskWork>
      </div>
    )
  }

  if (phase === 'over') {
    const record = newRecord
    return (
      <div className="challenge arcade">
        <h2 className="prompt">⏱️ Tempo esgotado!</h2>
        <motion.div className="arcade-end" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <span className="arcade-big">{record ? '🥇' : '⭐'}</span>
          <b>{score} pontos</b>
          <small>{record ? 'Novo recorde! 🎉' : `Seu recorde: ${best} pontos`}</small>
          <div className="row">
            <button className="btn btn-ghost dark-ghost" onClick={() => setPhase('menu')}>Jogar de novo</button>
            <button className="btn btn-primary" onClick={() => onResult(true, `${score} pontos`)}>Terminar</button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="challenge arcade rush">
      <div className="rush-hud">
        <span className="rush-score">⭐ {score}</span>
        <motion.span key={mult(streak)} className={`rush-combo x${mult(streak)}`} initial={{ scale: 1.6 }} animate={{ scale: 1 }}>x{mult(streak)}</motion.span>
        <span className="rush-time">{Math.ceil(left)}s</span>
      </div>
      <div className="rush-bar"><span style={{ transform: `scaleX(${left / SECS})` }} className={left < 10 ? 'low' : ''} /></div>
      <div className="rush-pops" aria-hidden="true">
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span key={p.id} className={`rush-pop ${p.bad ? 'bad' : ''}`} initial={{ y: 0, opacity: 1, scale: 0.8 }} animate={{ y: -50, opacity: 0, scale: 1.3 }} transition={{ duration: 0.8 }}>
              {p.text}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
      {phase === 'ready' ? (
        <motion.div key={count} className="rush-count" initial={{ scale: 2.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          {count || 'Já!'}
        </motion.div>
      ) : mode === 'match' ? (
        <MatchMode onHit={hit} onMiss={miss} />
      ) : mode === 'sort' ? (
        <SortMode onHit={hit} onMiss={miss} />
      ) : (
        <CatchMode onHit={hit} onMiss={miss} speed={1 + score / 400} />
      )}
    </div>
  )
}

// Three pictures on top, three words below: drag each word to its picture (or tap word, then picture).
function MatchMode({ onHit, onMiss }) {
  const newSet = () => {
    const set = []
    for (const x of shuffle(RUSH_WORDS)) if (!set.some((y) => y.emoji === x.emoji) && set.length < 3) set.push(x)
    return set
  }
  const [set, setSet] = useState(newSet)
  const [order, setOrder] = useState(() => shuffle([0, 1, 2]))
  const [done, setDone] = useState([])
  const [sel, setSel] = useState(null)
  const [shake, setShake] = useState(null)
  const dragged = useRef(false) // a drag also ends with a tap event: ignore that tap

  const tryMatch = (wordIdx, zone) => {
    if (zone === null || done.includes(wordIdx)) return
    setSel(null)
    if (Number(zone) === wordIdx) {
      onHit(set[wordIdx])
      const d = [...done, wordIdx]
      if (d.length === set.length) {
        setTimeout(() => {
          setSet(newSet())
          setOrder(shuffle([0, 1, 2]))
          setDone([])
        }, 250)
      }
      setDone(d)
    } else {
      onMiss()
      setShake(Number(zone))
      setTimeout(() => setShake(null), 400)
    }
  }

  return (
    <div className="rush-match">
      <div className="rush-targets">
        {set.map((x, i) => (
          <motion.button key={`${x.en}-${i}`} data-zone={i} className={`rush-target ${done.includes(i) ? 'ok' : ''}`} initial={{ scale: 0 }} animate={shake === i ? { x: [0, -8, 8, -5, 5, 0], scale: 1 } : { scale: 1 }} onClick={() => sel !== null && tryMatch(sel, i)}>
            <Pic value={x.emoji} className="rush-target-pic" />
            {done.includes(i) && <b>{x.en}</b>}
          </motion.button>
        ))}
      </div>
      <p className="hint">Arraste a palavra até a figura</p>
      <div className="rush-chips">
        {order.map((i) =>
          done.includes(i) ? (
            <span key={`${set[i].en}-${i}`} className="rush-chip ghost" />
          ) : (
            <motion.button
              key={`${set[i].en}-${i}`}
              className={`rush-chip ${sel === i ? 'sel' : ''}`}
              drag
              dragSnapToOrigin
              dragElastic={1}
              whileDrag={{ scale: 1.15, zIndex: 20 }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={(e, info) => {
                tryMatch(i, zoneAt(info))
                setTimeout(() => (dragged.current = false), 0)
              }}
              onTap={() => !dragged.current && setSel(sel === i ? null : i)}
            >
              {set[i].en}
            </motion.button>
          )
        )}
      </div>
    </div>
  )
}

// One word at a time; drag it to its group (or tap the group).
function SortMode({ onHit, onMiss }) {
  const cats = CATEGORIES
  const [word, setWord] = useState(() => sample(RUSH_WORDS))
  const [n, setN] = useState(0)
  const [flash, setFlash] = useState(null) // { cat, ok }
  const answer = (cat) => {
    if (cat === null) return
    const ok = cat === word.cat
    setFlash({ cat, ok })
    setTimeout(() => setFlash(null), 350)
    if (ok) {
      onHit(word)
      let w = sample(RUSH_WORDS)
      while (w.en === word.en) w = sample(RUSH_WORDS)
      setWord(w)
      setN((k) => k + 1)
    } else onMiss()
  }
  return (
    <div className="rush-sort">
      <div className="rush-card-slot">
        <motion.div
          key={n}
          className="rush-card"
          drag
          dragSnapToOrigin
          dragElastic={1}
          whileDrag={{ scale: 1.1, rotate: -4, zIndex: 20 }}
          initial={{ scale: 0, rotate: 10 }}
          animate={{ scale: 1, rotate: 0 }}
          onDragEnd={(e, info) => answer(zoneAt(info))}
        >
          {word.en}
        </motion.div>
      </div>
      <p className="hint">Arraste para o grupo certo (ou toque no grupo)</p>
      <div className="rush-buckets">
        {cats.map((c) => (
          <motion.button
            key={c.id}
            data-zone={c.id}
            className={`rush-bucket ${flash?.cat === c.id ? (flash.ok ? 'ok' : 'bad') : ''}`}
            style={{ '--bucket': c.color }}
            animate={flash?.cat === c.id && !flash.ok ? { x: [0, -8, 8, -5, 5, 0] } : {}}
            onClick={() => answer(c.id)}
          >
            <span>{c.icon}</span>
            <b>{c.pt}</b>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

// Word bubbles fall; tap the one that names the picture before it reaches the floor.
function CatchMode({ onHit, onMiss, speed }) {
  const [target, setTarget] = useState(() => sample(RUSH_WORDS))
  const [bubbles, setBubbles] = useState([])
  const sinceTarget = useRef(0)
  const targetRef = useRef(target)
  useEffect(() => {
    targetRef.current = target
  }, [target])

  useEffect(() => {
    const spawn = () => {
      const t = targetRef.current
      const onScreen = bubbles.some((b) => b.en === t.en)
      const right = !onScreen && (sinceTarget.current >= 2 || Math.random() < 0.35)
      sinceTarget.current = right ? 0 : sinceTarget.current + 1
      const w = right ? t : sample(RUSH_WORDS.filter((x) => x.en !== t.en))
      const lane = Math.floor(Math.random() * 4)
      setBubbles((bs) => [...bs, { id: Math.random(), en: w.en, lane, dur: 5.2 / speed }])
    }
    const t = setTimeout(spawn, Math.max(450, 950 / speed))
    return () => clearTimeout(t)
  }, [bubbles, speed])

  const newTarget = () => {
    let t = sample(RUSH_WORDS)
    while (t.en === targetRef.current.en) t = sample(RUSH_WORDS)
    sinceTarget.current = 2
    setTarget(t)
  }
  const tap = (b) => {
    setBubbles((bs) => bs.filter((x) => x.id !== b.id))
    if (b.en === target.en) {
      onHit(target)
      newTarget()
    } else onMiss()
  }
  const fell = (b) => {
    setBubbles((bs) => bs.filter((x) => x.id !== b.id))
    if (b.en === targetRef.current.en) {
      onMiss()
      newTarget()
    }
  }

  return (
    <div className="rush-catch">
      <motion.div key={target.en} className="rush-prompt" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
        <Pic value={target.emoji} className="rush-prompt-pic" />
        <small>Toque na palavra desta figura</small>
      </motion.div>
      <div className="rush-sky">
        {bubbles.map((b) => (
          <motion.button
            key={b.id}
            className="rush-bubble"
            style={{ left: `${4 + b.lane * 24}%` }}
            initial={{ y: -60 }}
            animate={{ y: 360 }}
            transition={{ duration: b.dur, ease: 'linear' }}
            onAnimationComplete={() => fell(b)}
            onPointerDown={() => tap(b)}
            whileTap={{ scale: 1.3 }}
          >
            {b.en}
          </motion.button>
        ))}
      </div>
    </div>
  )
}


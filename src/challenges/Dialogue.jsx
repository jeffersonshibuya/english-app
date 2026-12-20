import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Pic from '../components/Pic'
import { speakDialogue } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork, HintButton } from '../components/AskCard'
import { usePtHint } from '../lib/difficulty'

const withVoice = (d) => d.lines.map((l) => ({ ...l, voice: (l.s === 'a' ? d.a : d.b).voice }))

// Hook: plays the dialogue and tells which line is being spoken.
function usePlayer(d) {
  const [line, setLine] = useState(-1) // line being spoken, -1 = silent
  const [plays, setPlays] = useState(0) // finished playbacks
  const stop = useRef(() => {})
  const play = (slow = false) => {
    stop.current()
    stop.current = speakDialogue(withVoice(d), {
      slow,
      onLine: setLine,
      onEnd: () => {
        setLine(-1)
        setPlays((n) => n + 1)
      },
    })
  }
  useEffect(() => () => stop.current(), [])
  return { line, plays, play }
}

function Speaker({ p, talking, side }) {
  return (
    <motion.div className={`dlg-speaker ${side} ${talking ? 'talking' : ''}`} animate={talking ? { y: [0, -8, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }} transition={talking ? { repeat: Infinity, duration: 0.7 } : {}}>
      <span className="dlg-face">{p.emoji}</span>
      <b>{p.name}</b>
      {talking && <span className="dlg-wave">🔊</span>}
    </motion.div>
  )
}

// Listen to the conversation. The text stays hidden unless the child asks for it.
export function DialogueListen({ item: d, onResult }) {
  const { line, plays, play } = usePlayer(d)
  const [showText, setShowText] = useState(false)
  const pt = usePtHint(d.id) // translation under each line of the text (difficulty.ptHint)
  const [started, setStarted] = useState(false)
  const [canGo, setCanGo] = useState(false)
  const speaking = line >= 0 ? d.lines[line].s : null
  const start = (slow) => {
    sfx.tap()
    setStarted(true)
    play(slow)
    // some browsers have no voices: never block the child
    setTimeout(() => setCanGo(true), 4000)
  }
  const ready = canGo || plays > 0
  return (
    <div className="challenge dialogue">
      <h2 className="prompt left">🎧 {d.title}</h2>
      <AskCard media={<span className="ask-pic ask-emoji" aria-hidden="true">🎧</span>} label={d.place} title="Ouça a conversa com atenção" titleClass="ask-sentence" sub="Depois vêm as perguntas!" />
      <AskWork label="">
      <div className="dlg-stage">
        <Speaker p={d.a} side="left" talking={speaking === 'a'} />
        <span className="dlg-place">{d.place}</span>
        <Speaker p={d.b} side="right" talking={speaking === 'b'} />
      </div>
      <AnimatePresence>
        {showText && (
          <motion.div className="dlg-text" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            {d.lines.map((l, i) => (
              <p key={i} className={`dlg-line ${l.s} ${i === line ? 'now' : ''}`}>
                <span>{(l.s === 'a' ? d.a : d.b).emoji}</span>
                <span>
                  {l.en}
                  {pt.show && <small>{l.pt}</small>}
                </span>
              </p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="dlg-actions">
        {!started ? (
          <motion.button className="btn btn-primary dlg-play" whileTap={{ scale: 0.92 }} onClick={() => start(false)} animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            ▶️ Ouvir a conversa
          </motion.button>
        ) : (
          <>
            <button className="btn btn-ghost dark-ghost" onClick={() => start(false)}>🔁 Ouvir de novo</button>
            <button className="btn btn-ghost dark-ghost" onClick={() => start(true)}>🐢 Mais devagar</button>
          </>
        )}
      </div>
      {started && (
        <div className="dlg-actions">
          <button className="link-btn ink" onClick={() => setShowText(!showText)}>{showText ? '🙈 Esconder texto' : '📝 Mostrar texto'}</button>
          {showText && !pt.show && <button className="link-btn ink" onClick={pt.reveal}>💡 Português</button>}
          <motion.button className="btn btn-primary" disabled={!ready} whileTap={{ scale: 0.92 }} onClick={() => onResult(true, '', { silent: true })}>
            Responder perguntas ➜
          </motion.button>
        </div>
      )}
      </AskWork>
    </div>
  )
}

// A question about the dialogue. It can be heard again.
export function DialogueQuestion({ item, options, onResult }) {
  const { dialogue: d, q } = item
  const { line, play } = usePlayer(d)
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null
  const speaking = line >= 0 ? d.lines[line].s : null
  const pt = usePtHint(q.q) // translation of the question (difficulty.ptHint)
  const choose = (o) => {
    if (done) return
    setChosen(o.en)
    const ok = o.en === q.answer
    if (ok) sfx.correct()
    else {
      sfx.wrong()
      pt.miss()
    }
    onResult(ok, q.answer)
  }
  return (
    <div className="challenge dialogue">
      <h2 className="prompt left">🎧 {d.title}</h2>
      <AskCard media={<span className="ask-pic ask-duo" aria-hidden="true"><span className={speaking === 'a' ? 'talking' : ''}>{d.a.emoji}</span><span className={speaking === 'b' ? 'talking' : ''}>{d.b.emoji}</span></span>}
        label={`Pergunta · ${d.place}`} title={q.q} titleClass="ask-sentence" sub={pt.show ? q.pt : null} onListen={() => play()} listenLabel="Ouvir a conversa"
        actions={!pt.show && <HintButton onClick={pt.reveal} />} />
      <AskWork label="Escolha a resposta">
      <div className="grid-cards story-options">
        {options.map((o) => {
          const state = !done ? '' : o.en === q.answer ? 'right' : o.en === chosen ? 'wrong' : 'dim'
          return (
            <motion.button key={o.en} className={`card pic-card ${state}`} whileTap={!done ? { scale: 0.92 } : {}} onClick={() => choose(o)} animate={state === 'wrong' ? { x: [0, -12, 12, -8, 8, 0] } : {}}>
              <Pic value={o.emoji} />
              <span className="pic-label">{o.en}</span>
            </motion.button>
          )
        })}
      </div>
      </AskWork>
    </div>
  )
}

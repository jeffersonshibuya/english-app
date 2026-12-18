import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import PuzzleScene from './PuzzleScene'
import Mascot from './Mascot'
import { PIECES, PUZZLES, puzzleState, puzzleWords } from '../data/puzzles'
import Pic from './Pic'
import { speak } from '../lib/speech'
import { shuffle } from '../lib/util'
import { sfx } from '../lib/sfx'

export const DEFAULT_PRIZE = 'Uma surpresa dos pais 🎁'
const cell = (i) => `${(i % 3) * 100} ${Math.floor(i / 3) * 100} 100 100`
// Pieces are earned in a fixed mixed-up order, so the picture appears bit by bit.
const ORDER = [4, 0, 8, 2, 6, 1, 7, 3, 5]

export default function Puzzle({ worlds, worldIdx, setWorldIdx, profile, prizes, onPlace, onSetPrize, onBack }) {
  const world = worlds[worldIdx]
  const pz = PUZZLES[world.id]
  const st = puzzleState(profile, world)
  const earnedIds = ORDER.slice(0, st.earned)
  const tray = useMemo(() => shuffle(earnedIds.filter((i) => !st.placed.includes(i))), [world.id, st.earned, st.placed.length]) // eslint-disable-line
  const [selected, setSelected] = useState(null)
  const [wrongSlot, setWrongSlot] = useState(null)
  const [gate, setGate] = useState(false)
  const prize = prizes?.[world.id] || DEFAULT_PRIZE
  const words = puzzleWords(world)
  const [hint, setHint] = useState('')

  const go = (i) => {
    setSelected(null)
    setWorldIdx(i)
  }

  const tapSlot = (slot) => {
    if (selected === null || st.placed.includes(slot)) return
    if (slot === selected) {
      sfx.correct()
      onPlace(world.id, slot)
      setSelected(null)
      setHint('')
      if (st.placed.length + 1 >= PIECES) {
        setTimeout(() => {
          sfx.win()
          confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } })
        }, 300)
      }
    } else {
      sfx.wrong()
      setHint(`Esse lugar é de outra palavra. "${words[selected].en}" quer dizer o quê?`)
      setWrongSlot(slot)
      setTimeout(() => setWrongSlot(null), 500)
    }
  }

  return (
    <div className="puzzle">
      <div className="level-top">
        <button className="icon-btn" onClick={onBack} aria-label="Voltar ao mapa">✕</button>
        <h1 className="puzzle-title">🧩 Quebra-cabeça</h1>
      </div>
      <div className="world-nav">
        <button className="icon-btn" disabled={worldIdx === 0} onClick={() => go(worldIdx - 1)} aria-label="Anterior">◀</button>
        <div className="world-title">
          <span>{world.emoji}</span>
          <div>
            <small>Mundo {worldIdx + 1}</small>
            <b>{pz.title}</b>
            <small>{st.done ? 'Completo!' : `${st.placed.length} de ${PIECES} peças no lugar`}</small>
          </div>
        </div>
        <button className="icon-btn" disabled={worldIdx === worlds.length - 1} onClick={() => go(worldIdx + 1)} aria-label="Próximo">▶</button>
      </div>

      <div className="puzzle-main">
        <motion.div className={`puzzle-board ${st.done ? 'done' : ''}`} key={world.id} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          {st.done ? (
            <PuzzleScene worldId={world.id} className="puzzle-full" />
          ) : (
            Array.from({ length: PIECES }, (_, i) => (
              <motion.button
                key={i}
                className={`slot-cell ${st.placed.includes(i) ? 'filled' : ''} ${selected !== null && !st.placed.includes(i) ? 'target' : ''}`}
                onClick={() => tapSlot(i)}
                animate={wrongSlot === i ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                aria-label={`Lugar ${i + 1}`}
              >
                {st.placed.includes(i) ? (
                  <motion.div initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="piece-fill">
                    <PuzzleScene worldId={world.id} viewBox={cell(i)} />
                  </motion.div>
                ) : (
                  <span className="slot-clue">
                    <Pic value={words[i].emoji} className="slot-pic" />
                  </span>
                )}
              </motion.button>
            ))
          )}
        </motion.div>

        <div className="puzzle-side">
          {st.done ? (
            <motion.div className="prize-card" initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.3 }}>
              <Mascot mood="happy" size={56} />
              <small>Você montou o quebra-cabeça e ganhou:</small>
              <b>{prize}</b>
              <span>Mostre esta tela para seus pais! 🎉</span>
            </motion.div>
          ) : (
            <>
              <p className="puzzle-help">
                {hint || (tray.length ? (selected === null ? 'Cada peça tem uma palavra em inglês. Toque numa peça e depois na figura que combina com ela.' : `Onde fica "${words[selected].en}"? Toque na figura certa!`) : st.earned < PIECES ? 'Ganhe estrelas neste mundo ou faça a Missão do dia para ganhar peças!' : '')}
              </p>
              <div className="tray">
                <AnimatePresence>
                  {tray.map((i, k) => (
                    <motion.button
                      key={i}
                      className={`tray-piece ${selected === i ? 'sel' : ''}`}
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ scale: selected === i ? 1.12 : 1, rotate: selected === i ? 0 : ((k * 37) % 20) - 10 }}
                      exit={{ scale: 0 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        sfx.tap()
                        speak(words[i].en)
                        setSelected(selected === i ? null : i)
                      }}
                      aria-label={`Peça ${words[i].en}`}
                    >
                      <span className="piece-word">{words[i].en}</span>
                    </motion.button>
                  ))}
                </AnimatePresence>
                {Array.from({ length: PIECES - st.earned }, (_, k) => (
                  <div key={`l${k}`} className="tray-piece locked">🔒</div>
                ))}
              </div>
              <div className="prize-preview">🎁 Prêmio ao completar: <b>{prize}</b></div>
            </>
          )}
          <button className="link-btn dark" onClick={() => setGate(true)}>🔒 Pais: escolher o prêmio</button>
        </div>
      </div>
      <AnimatePresence>
        {gate && <PrizeGate worldTitle={pz.title} prize={prizes?.[world.id] ?? ''} onSave={(t) => { onSetPrize(world.id, t); setGate(false) }} onClose={() => setGate(false)} />}
      </AnimatePresence>
    </div>
  )
}

// A simple question so the kids don't change the prize themselves.
function PrizeGate({ worldTitle, prize, onSave, onClose }) {
  const [a] = useState(() => 12 + Math.floor(Math.random() * 8))
  const [b] = useState(() => 6 + Math.floor(Math.random() * 4))
  const [answer, setAnswer] = useState('')
  const [text, setText] = useState(prize)
  const open = Number(answer) === a * b
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>🎁 Prêmio: {worldTitle}</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        {!open ? (
          <div className="gate">
            <p>Área dos pais. Quanto é {a} × {b}?</p>
            <input id="gate-answer" className="type-input" inputMode="numeric" value={answer} onChange={(e) => setAnswer(e.target.value)} autoFocus />
          </div>
        ) : (
          <form className="gate" onSubmit={(e) => { e.preventDefault(); onSave(text.trim()) }}>
            <p>O que a criança ganha ao completar este quebra-cabeça?</p>
            <input id="prize-text" className="type-input" value={text} maxLength={60} onChange={(e) => setText(e.target.value)} placeholder="ex.: sorvete no fim de semana" autoFocus />
            <button className="btn btn-primary">Salvar</button>
          </form>
        )}
      </motion.div>
    </motion.div>
  )
}

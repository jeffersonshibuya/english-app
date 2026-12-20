import { useMemo, useRef, useState } from 'react'
import { motion, LayoutGroup } from 'framer-motion'
import VerbScene from '../components/VerbScene'
import AskCard, { AskWork, AskEmoji, HintButton } from '../components/AskCard'
import { useDifficulty, usePtHint } from '../lib/difficulty'
import { shuffle } from '../lib/util'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'

const inside = (r, p) => r && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom

// Build the sentence: drag the word blocks into the line (or tap them), drag inside the line
// to change the order, drag a block back down (or tap it) to take it out.
export default function SentenceBuild({ item, onResult }) {
  const target = item.words.join(' ')
  const spoken = target + (item.end ?? '')
  // Portuguese prompt (difficulty.ptHint). In "Montar frases" (grammar 'build', it has a stepTitle) translating
  // the Portuguese into English IS the exercise, so 'afterMiss' keeps it on screen there; only 'hint' hides it.
  // Hidden: the English sentence plays on its own and the child orders what was heard (picture helps).
  const { ptHint } = useDifficulty()
  const pt = usePtHint(spoken, item.stepTitle && ptHint === 'afterMiss' ? 'always' : undefined)
  const audio = ptHint !== 'always' || !pt.show // audio buttons whenever the level is past "always"
  const blocks = useMemo(() => {
    let s = shuffle(item.words.map((w, i) => ({ w, id: i })))
    // avoid showing it already solved
    if (s.map((b) => b.w).join(' ') === target) s = [...s.slice(1), s[0]]
    return s
  }, [item, target])
  const [line, setLine] = useState([]) // block ids in order
  const [result, setResult] = useState(null)
  const [over, setOver] = useState(false) // a block is being dragged over the line
  const lineRef = useRef(null)
  const bankRef = useRef(null)
  const moved = useRef(false) // a drag just happened: ignore the click that follows

  const word = (id) => blocks.find((b) => b.id === id).w
  // where in the line a block dropped at point p goes: before the first block that is after p
  const indexAt = (p, without) => {
    const els = [...(lineRef.current?.querySelectorAll('[data-block]') ?? [])].filter((el) => Number(el.dataset.block) !== without)
    const i = els.findIndex((el) => {
      const r = el.getBoundingClientRect()
      const sameRow = p.y >= r.top - 6 && p.y <= r.bottom + 6
      return (sameRow && p.x < r.left + r.width / 2) || p.y < r.top - 6
    })
    return i < 0 ? els.length : i
  }
  const pointOf = (e, info) => ({ x: e.clientX ?? info.point.x - window.scrollX, y: e.clientY ?? info.point.y - window.scrollY })

  const drop = (id, e, info) => {
    moved.current = true
    setTimeout(() => (moved.current = false), 50)
    setOver(false)
    if (result) return
    const p = pointOf(e, info)
    const inLine = line.includes(id)
    if (inside(lineRef.current?.getBoundingClientRect(), p)) {
      const rest = line.filter((x) => x !== id)
      const at = indexAt(p, id)
      rest.splice(at, 0, id)
      sfx.tap()
      setLine(rest)
    } else if (inLine && inside(bankRef.current?.getBoundingClientRect(), p)) {
      setLine(line.filter((x) => x !== id))
    }
  }
  const dragging = (e, info) => setOver(inside(lineRef.current?.getBoundingClientRect(), pointOf(e, info)))

  const add = (id) => {
    if (result || moved.current) return
    sfx.tap()
    setLine([...line, id])
  }
  const remove = (id) => !result && !moved.current && setLine(line.filter((x) => x !== id))

  const check = () => {
    const ok = line.map(word).join(' ') === target
    setResult(ok ? 'right' : 'wrong')
    if (ok) sfx.correct()
    else {
      sfx.wrong()
      pt.miss()
    }
    speak(spoken)
    onResult(ok, spoken)
  }

  const blockProps = (id) => ({
    drag: !result,
    dragSnapToOrigin: true,
    dragElastic: 0.9,
    dragMomentum: false,
    whileDrag: { scale: 1.12, zIndex: 20, boxShadow: '0 10px 24px #0004' },
    onDrag: dragging,
    onDragEnd: (e, info) => drop(id, e, info),
    'data-block': id,
  })

  return (
    <div className="challenge">
      <h2 className="prompt left">Monte a frase</h2>
      <AskCard
        media={item.anim ? <div className="ask-scene"><VerbScene emoji={item.emoji} anim={item.anim} prop={item.prop} size={64} /></div> : <AskEmoji value={item.emoji} />}
        label={item.stepTitle ?? (pt.show ? 'Em português' : 'Em inglês')} title={pt.show ? `“${item.pt}”` : 'Ouça e monte a frase'}
        titleClass={pt.show ? 'ask-sentence' : ''} sub={`${blocks.length} palavras em inglês`}
        say={audio ? spoken : undefined} autoPlay={!pt.show} actions={!pt.show && <HintButton onClick={pt.reveal} />} />
      <AskWork label="Arraste ou toque nas palavras">
      <LayoutGroup>
        <motion.div ref={lineRef} className={`sentence-line ${result ?? ''} ${over ? 'over' : ''}`} animate={result === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : {}}>
          {line.length === 0 && <span className="placeholder">arraste ou toque nas palavras</span>}
          {line.map((id) => (
            <motion.button layout layoutId={`b${id}`} key={id} className="block in-line" onClick={() => remove(id)} {...blockProps(id)}>
              {word(id)}
            </motion.button>
          ))}
          {line.length > 0 && item.end && <span className="sentence-end">{item.end}</span>}
        </motion.div>
        <div ref={bankRef} className="block-bank">
          {blocks
            .filter((b) => !line.includes(b.id))
            .map((b) => (
              <motion.button layout layoutId={`b${b.id}`} key={b.id} className="block" whileTap={{ scale: 0.92 }} onClick={() => add(b.id)} {...blockProps(b.id)}>
                {b.w}
              </motion.button>
            ))}
        </div>
      </LayoutGroup>
      </AskWork>
      {!result && (
        <div className="check-bar">
          <button className="check-btn" disabled={line.length !== blocks.length} onClick={check}>Verificar</button>
        </div>
      )}
    </div>
  )
}

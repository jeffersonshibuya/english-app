import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Pic from '../components/Pic'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import AskCard, { AskWork, AskEmoji, HintButton } from '../components/AskCard'
import { usePtHint } from '../lib/difficulty'
const storyText = (st) => st.panels.map((p) => p.en).join(' ')

// Read the story panel by panel, with audio. Then the questions come.
export function StoryRead({ item: story, onResult }) {
  const [i, setI] = useState(0)
  const [showPt, setShowPt] = useState(false)
  const p = story.panels[i]
  const last = i === story.panels.length - 1
  return (
    <div className="challenge story">
      <h2 className="prompt left">📖 {story.title}</h2>
      <div className="story-dots">
        {story.panels.map((_, k) => <span key={k} className={k <= i ? 'on' : ''} />)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }}>
          <AskCard media={<AskEmoji value={p.emoji} />} label={`Parte ${i + 1} de ${story.panels.length}`}
            title={p.en} titleClass="ask-sentence" sub={showPt ? p.pt : null} say={p.en} />
        </motion.div>
      </AnimatePresence>
      <div className="story-actions">
        <button className="btn btn-ghost" onClick={() => setShowPt(!showPt)}>{showPt ? 'Esconder português' : '🇧🇷 Ajuda em português'}</button>
        {i > 0 && <button className="btn btn-ghost" onClick={() => setI(i - 1)}>◀ Voltar</button>}
        <motion.button className="btn btn-primary" whileTap={{ scale: 0.92 }} onClick={() => (last ? onResult(true, '', { silent: true }) : (sfx.tap(), setI(i + 1)))}>
          {last ? 'Responder perguntas ➜' : 'Próximo ➜'}
        </motion.button>
      </div>
    </div>
  )
}

// A listening question about the story. The story can be heard again.
export function StoryQuestion({ item, options, onResult }) {
  const { story, q } = item
  const [chosen, setChosen] = useState(null)
  const done = chosen !== null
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
    <div className="challenge story">
      <h2 className="prompt left">📖 {story.title}</h2>
      <AskCard media={<AskEmoji value={story.panels[0].emoji} />}
        label="Pergunta" title={q.q} titleClass="ask-sentence" sub={pt.show ? q.pt : null} say={q.q}
        actions={<>
          <button className="ask-link" onClick={() => speak(storyText(story))}>📖 História</button>
          {!pt.show && <HintButton onClick={pt.reveal} />}
        </>} />
      <AskWork label="Escolha a resposta">
      <div className="grid-cards story-options">
        {options.map((o) => {
          const state = !done ? '' : o.en === q.answer ? 'right' : o.en === chosen ? 'wrong' : 'dim'
          return (
            <motion.button key={o.en} className={`card pic-card ${state}`} whileTap={!done ? { scale: 0.92 } : {}} onClick={() => choose(o)}
              animate={state === 'wrong' ? { x: [0, -12, 12, -8, 8, 0] } : {}}>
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

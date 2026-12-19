import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButtons from '../components/SpeakButtons'
import Pic from '../components/Pic'
import { speak } from '../lib/speech'
import { sfx } from '../lib/sfx'
import { storyText } from '../data/stories'

// Read the story panel by panel, with audio. Then the questions come.
export function StoryRead({ item: story, onResult }) {
  const [i, setI] = useState(0)
  const [showPt, setShowPt] = useState(false)
  const p = story.panels[i]
  const last = i === story.panels.length - 1
  return (
    <div className="challenge story">
      <h2 className="prompt">📖 {story.title}</h2>
      <div className="story-dots">
        {story.panels.map((_, k) => <span key={k} className={k <= i ? 'on' : ''} />)}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} className="story-panel" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -80, opacity: 0 }}>
          <div className="story-scene">{p.emoji}</div>
          <p className="story-line">{p.en}</p>
          {showPt && <p className="story-pt">{p.pt}</p>}
          <SpeakButtons text={p.en} />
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
  const choose = (o) => {
    if (done) return
    setChosen(o.en)
    const ok = o.en === q.answer
    if (ok) sfx.correct()
    else sfx.wrong()
    onResult(ok, q.answer)
  }
  return (
    <div className="challenge story">
      <div className="story-strip" title={story.title}>
        {story.panels.map((p, k) => <span key={k}>{p.emoji}</span>)}
        <button className="link-btn ink" onClick={() => speak(storyText(story))}>🔊 Ouvir a história</button>
      </div>
      <h2 className="prompt">{q.q}</h2>
      <SpeakButtons text={q.q} />
      <p className="story-pt">{q.pt}</p>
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
    </div>
  )
}

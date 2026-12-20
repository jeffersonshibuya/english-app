import { useEffect, useRef } from 'react'
import './Levels.css'
import { motion } from 'framer-motion'
import Mascot from './Mascot'
import { worldUnlocked } from './WorldMap'

// The journey of one level: each place teaches a new theme. Tap a place to open its lessons.
// At the end of the trail, the level test ("Castelo da prova") opens the next level.
export default function Journey({ level, worlds, profile, onOpen, top, tabs, revisit, onLevels, exam, onExam }) {
  const stars = (w) => w.levels.reduce((n, l) => n + (profile.stars[l.id] ?? 0), 0)
  const open = worlds.map((_, i) => worldUnlocked(worlds, profile, i))
  const done = (w) => w.levels.every((l) => profile.stars[l.id])
  const allDone = worlds.length > 0 && worlds.every(done)
  // the castle is the current stop once every place is done
  const current = allDone ? worlds.length : Math.max(0, worlds.findIndex((w, i) => open[i] && !done(w)))
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [])

  const doneCount = worlds.filter(done).length

  return (
    <div className="map journey">
      <div className="map-header">
        {top}
        <div className="journey-title">
          <div className="jt-row">
            <button className="jt-level" onClick={onLevels} aria-label={`Nível ${level.order}, ${level.title}. Ver todos os níveis`}>
              <span className="jt-badge" aria-hidden="true">{level.badge}</span>
              <span><small>Nível {level.order}</small><b>{level.title}</b></span>
              <span className="jt-more" aria-hidden="true">›</span>
            </button>
            <span className="jt-count">{doneCount} / {worlds.length} lugares</span>
          </div>
          <small>{revisit ? `Revisitando o Nível ${level.order}. Toque no selo para voltar ao seu nível.` : level.goal}</small>
        </div>
      </div>

      <div className="jtrail">
        {worlds.map((w, i) => {
          const isOpen = open[i]
          const isCur = i === current
          const n = stars(w)
          const side = i % 2 ? 'right' : 'left'
          return (
            <motion.div key={w.id} ref={isCur ? ref : null} className={`tstop ${side}`}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              {i > 0 && <Link from={i % 2 ? 'left' : 'right'} />}
              <div className="tnode-wrap">
                {isCur && <span className="tnode-pulse" aria-hidden="true" />}
                {isCur && <span className="place-mascot"><Mascot size={40} /></span>}
                <motion.button className={`tnode theme-${w.theme} ${isOpen ? '' : 'locked'} ${isCur ? 'current' : ''} ${done(w) ? 'done' : ''}`}
                  disabled={!isOpen} onClick={() => onOpen(i)} whileTap={isOpen ? { scale: 0.94 } : {}}
                  aria-label={`Lugar ${i + 1}, ${w.place}${isOpen ? '' : ' (bloqueado)'}`}>
                  <span className="tnode-face"><span className="place-emoji">{w.placeEmoji}</span></span>
                  {!isOpen && <span className="tlock" aria-hidden="true">🔒</span>}
                  {done(w) && <span className="tdone" aria-hidden="true">✓</span>}
                </motion.button>
              </div>
              <div className={`tcard ${isCur ? 'current' : ''} ${isOpen ? '' : 'locked'}`}>
                <span className="tcard-tag">Lugar {i + 1}{isCur ? ' · Agora' : done(w) ? ' · Completo' : ''}</span>
                <b>{w.place}</b>
                <span className="tcard-sub">{w.title}</span>
                <div className="tcard-progress">
                  <div className="place-bar"><span style={{ width: `${(n / (w.levels.length * 3)) * 100}%` }} /></div>
                  <small>★ {n}/{w.levels.length * 3}</small>
                </div>
                {isCur && (
                  <button className="tcard-go" onClick={() => onOpen(i)}>▶ {n ? 'Continuar' : 'Começar'}</button>
                )}
              </div>
            </motion.div>
          )
        })}
        {worlds.length > 0 && (
          <ExamStop index={worlds.length} level={level} exam={exam} current={current === worlds.length} innerRef={current === worlds.length ? ref : null} onExam={onExam} />
        )}
      </div>
      {tabs}
    </div>
  )
}

// The last stop of the trail: the level test. Locked until every place is done and the
// average of stars is reached; then it pulses. Passed: shows the best score.
function ExamStop({ index, level, exam, current, innerRef, onExam }) {
  const k = index
  const open = exam.ready || exam.passed
  const best = exam.best != null ? Math.round(exam.best * 100) : null
  const tag = exam.passed ? 'Prova · Aprovado' : exam.ready ? 'Prova · Pronto!' : 'Prova do nível'
  const sub = exam.passed
    ? `Melhor nota: ${best}%`
    : exam.ready
    ? `${level.exam.questions} perguntas · passe com ${Math.round(level.exam.pass * 100)}%`
    : !exam.allPlaces
    ? 'Complete todos os lugares para abrir'
    : `Faltam ${exam.starsToGo} estrelas: refaça as lições mais fracas`
  return (
    <motion.div ref={innerRef} className={`tstop ${k % 2 ? 'right' : 'left'} exam-stop`} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.05 }}>
      <Link from={k % 2 ? 'left' : 'right'} />
      <div className="tnode-wrap">
        {current && open && !exam.passed && <span className="tnode-pulse" aria-hidden="true" />}
        <motion.button className={`tnode theme-night exam-node ${open ? '' : 'locked'} ${exam.passed ? 'done' : ''}`} disabled={!open} onClick={onExam}
          whileTap={open ? { scale: 0.94 } : {}} aria-label={`Prova do nível ${level.order}${open ? '' : ' (bloqueada)'}`}>
          <span className="tnode-face"><span className="place-emoji">🏰</span></span>
          {!open && <span className="tlock" aria-hidden="true">🔒</span>}
          {exam.passed && <span className="tdone" aria-hidden="true">✓</span>}
        </motion.button>
      </div>
      <div className={`tcard ${current ? 'current' : ''} ${open ? '' : 'locked'}`}>
        <span className="tcard-tag">{tag}</span>
        <b>Castelo da prova</b>
        <span className="tcard-sub">{sub}</span>
        {open && (
          <button className="tcard-go" onClick={onExam}>{exam.passed ? '↻ Fazer de novo' : '▶ Fazer a prova'}</button>
        )}
      </div>
    </motion.div>
  )
}

// Dotted curve from the previous place (other side) down to this one.
function Link({ from }) {
  const [a, b] = from === 'left' ? [25, 75] : [75, 25]
  return (
    <svg className="tlink" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M${a} 0 C${a} 24 ${b} 16 ${b} 40`} />
    </svg>
  )
}

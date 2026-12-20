import { motion } from 'framer-motion'
import { LEVELS } from '../data/levels/index.js'
import { levelUnlocked, levelReady, levelStars, lessonsOf, placesDone, examState } from '../lib/levels'
import './Levels.css'

// All the levels, as a road: passed ones with a trophy, the current one shining, the next ones locked
// (with what they teach, so the child knows what is coming). Opening a passed level revisits it.
export default function LevelsScreen({ profile, viewing, onOpen, onExam, onBack, tabs }) {
  return (
    <div className="map levels-screen">
      <div className="lhead">
        <button className="lhead-back" onClick={onBack} aria-label="Voltar para a jornada">‹</button>
        <div className="lhead-title">
          <small>Sua escalada no inglês</small>
          <h1>Níveis</h1>
        </div>
        <span className="lhead-stars">🏆 {(profile.levelsPassed ?? []).length}/{LEVELS.length}</span>
      </div>
      <div className="lv-road">
        {LEVELS.map((lv, i) => {
          const ready = levelReady(lv)
          const open = ready && levelUnlocked(profile, lv)
          const passed = (profile.levelsPassed ?? []).includes(lv.id)
          const isCur = lv.id === profile.level
          const ex = examState(profile, lv)
          const lessons = lessonsOf(lv).length
          const stars = levelStars(profile, lv)
          const state = passed ? 'passed' : isCur ? 'current' : open ? 'open' : 'locked'
          return (
            <motion.div key={lv.id} className={`lv-card ${state} ${viewing === lv.id ? 'viewing' : ''}`} style={{ '--lv': lv.color }}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <div className="lv-badge" aria-hidden="true">
                <span>{open ? lv.badge : '🔒'}</span>
                {passed && <i>✓</i>}
              </div>
              <div className="lv-body">
                <span className="lv-tag">
                  Nível {lv.order} · {lv.cefr}
                  {isCur && <b className="lv-now">Agora</b>}
                  {passed && <b className="lv-ok">Aprovado{ex.best != null ? ` · ${Math.round(ex.best * 100)}%` : ''}</b>}
                </span>
                <b className="lv-title">{lv.title}</b>
                <span className="lv-goal">{ready ? lv.goal : 'Em breve: estamos preparando este nível.'}</span>
                {open && (
                  <div className="lv-progress">
                    <div className="place-bar"><span style={{ width: `${lessons ? (stars / (lessons * 3)) * 100 : 0}%` }} /></div>
                    <small>{placesDone(profile, lv)}/{lv.worlds.length} lugares · ★ {stars}/{lessons * 3}</small>
                  </div>
                )}
                {!open && ready && i > 0 && <span className="lv-lock">Passe na prova do Nível {LEVELS[i - 1].order} para abrir</span>}
                {open && (
                  <div className="lv-actions">
                    <button className="btn btn-primary" onClick={() => onOpen(lv.id)}>{isCur ? '▶ Continuar' : passed ? '↻ Revisitar' : '▶ Jogar'}</button>
                    {/* placement: a child who already knows the level can try the test to skip it (needs a higher score) */}
                    {!passed && !ex.ready && (
                      <button className="btn btn-ghost" onClick={() => onExam(lv)} title={`Para pular o nível: ${Math.round(lv.exam.skipPass * 100)}% de acerto`}>
                        ⏩ Prova para pular
                      </button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
        <p className="lv-more">Mais níveis estão a caminho, até você conversar em inglês! 🚀</p>
      </div>
      {tabs}
    </div>
  )
}

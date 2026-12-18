import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Avatar from './Avatar'
import { streak } from '../lib/storage'
import { PIECES, puzzleState } from '../data/puzzles'

// Zig-zag trail of levels. Next level unlocks with at least 1 star.
const POS = [
  { x: 25, y: 85 },
  { x: 70, y: 72 },
  { x: 30, y: 59 },
  { x: 72, y: 47 },
  { x: 28, y: 33 },
  { x: 66, y: 20 },
]
const DECO_POS = ['d1', 'd2', 'd3', 'd4']

export const worldUnlocked = (worlds, profile, wi) => wi === 0 || worlds[wi - 1].levels.every((l) => (profile.stars[l.id] ?? 0) > 0)

export default function WorldMap({ worlds, worldIdx, setWorldIdx, profile, sound, onToggleSound, onPlay, onSwitch, onMedals, onPractice, onMission, missionDone, onPuzzle, onGames }) {
  const world = worlds[worldIdx]
  const levels = world.levels
  const unlocked = (i) => (i === 0 ? worldUnlocked(worlds, profile, worldIdx) : (profile.stars[levels[i - 1].id] ?? 0) > 0)
  const currentIdx = Math.max(0, levels.findIndex((l, i) => unlocked(i) && !profile.stars[l.id]))
  const allDone = levels.every((l) => profile.stars[l.id])
  const total = Object.values(profile.stars).reduce((a, b) => a + b, 0)
  const days = streak(profile.days)
  const toPractice = Object.values(profile.mistakes).filter((n) => n > 0).length
  const path = POS.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ')
  const nextOpen = worldIdx + 1 < worlds.length && worldUnlocked(worlds, profile, worldIdx + 1)

  return (
    <div className="map">
      <div className="map-header">
      <div className="map-top">
        <button className="player-chip" onClick={onSwitch} title="Trocar jogador">
          <Avatar value={profile.avatar} className="chip-avatar" /> {profile.name}
        </button>
        <div className="chips">
          <div className="chip streak" title="Dias seguidos jogando">🔥 {days}</div>
          <div className="chip stars">★ {total}</div>
          <button className="chip" onClick={onMedals} title="Medalhas">🏅</button>
          <button className="chip" onClick={onToggleSound} title={sound ? 'Desligar efeitos' : 'Ligar efeitos'} aria-label="Efeitos sonoros">
            {sound ? '🔔' : '🔕'}
          </button>
        </div>
      </div>

      <div className="world-nav">
        <button className="icon-btn" disabled={worldIdx === 0} onClick={() => setWorldIdx(worldIdx - 1)} aria-label="Mundo anterior">◀</button>
        <AnimatePresence mode="wait">
          <motion.div key={world.id} className="world-title" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
            <span>{world.emoji}</span>
            <div>
              <small>Mundo {worldIdx + 1} de {worlds.length}</small>
              <b>{world.title}</b>
            </div>
          </motion.div>
        </AnimatePresence>
        <button className="icon-btn" disabled={worldIdx === worlds.length - 1} onClick={() => setWorldIdx(worldIdx + 1)} aria-label="Próximo mundo">▶</button>
      </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={world.id} className={`map-board theme-${world.theme}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.3 }}>
          <div className="cloud c1">{world.theme === 'night' ? '⭐' : '☁️'}</div>
          <div className="cloud c2">{world.theme === 'night' ? '✨' : '☁️'}</div>
          {(world.deco ?? []).map((d, i) => (
            <div key={i} className={`deco ${DECO_POS[i]}`}>{d}</div>
          ))}
          <svg className="trail" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path d={path} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 10 }}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
          </svg>
          {levels.map((l, i) => {
            const open = unlocked(i)
            const s = profile.stars[l.id] ?? 0
            const isCurrent = open && i === currentIdx && !allDone
            return (
              <motion.div key={l.id} className="node-wrap" style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%`, x: '-50%', y: '-50%' }}
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15 + i * 0.1, type: 'spring' }}>
                {isCurrent && <div className="node-mascot"><Mascot size={40} /></div>}
                <motion.button
                  className={`node ${open ? 'open' : 'locked'} ${isCurrent ? 'current' : ''} ${s ? 'done' : ''}`}
                  disabled={!open}
                  whileHover={open ? { scale: 1.12 } : {}}
                  whileTap={open ? { scale: 0.9 } : {}}
                  animate={isCurrent ? { boxShadow: ['0 0 0 0 #ffd54f', '0 0 0 14px #ffd54f00'] } : {}}
                  transition={isCurrent ? { repeat: Infinity, duration: 1.4 } : {}}
                  onClick={() => onPlay(i)}
                >
                  {open ? l.icon : '🔒'}
                </motion.button>
                <div className="node-label">{l.title}</div>
                <div className="node-stars">
                  {[1, 2, 3].map((n) => <span key={n} className={n <= s ? 'on' : ''}>★</span>)}
                </div>
              </motion.div>
            )
          })}
          {!worldUnlocked(worlds, profile, worldIdx) && (
            <div className="world-lock">🔒 Termine o Mundo {worldIdx} para abrir este mundo</div>
          )}
          {allDone && (
            <motion.button className="next-world" whileTap={{ scale: 0.92 }} animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}
              onClick={() => nextOpen && setWorldIdx(worldIdx + 1)}>
              {nextOpen ? 'Mundo completo! Ir para o próximo ➜' : '🎉 Você completou todos os mundos!'}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>

      <nav className="tabbar" aria-label="Atalhos">
        <motion.button className={`tab mission ${missionDone ? 'done' : ''}`} whileTap={{ scale: 0.9 }} onClick={onMission}>
          <span className="tab-ico">{missionDone ? '✅' : '⭐'}</span>
          <span className="tab-label">{missionDone ? 'Missão feita' : 'Missão do dia'}</span>
        </motion.button>
        <motion.button className="tab" whileTap={{ scale: 0.9 }} onClick={onGames}>
          <span className="tab-ico">🎮</span>
          <span className="tab-label">Jogos</span>
        </motion.button>
        <motion.button className="tab" whileTap={{ scale: 0.9 }} onClick={onPuzzle}>
          <span className="tab-ico">🧩</span>
          <span className="tab-label">Quebra-cabeça</span>
          <span className="tab-badge info">{puzzleState(profile, world).placed.length}/{PIECES}</span>
        </motion.button>
        {toPractice > 0 && (
          <motion.button className="tab" whileTap={{ scale: 0.9 }} onClick={onPractice}>
            <span className="tab-ico">💪</span>
            <span className="tab-label">Treinar erros</span>
            <span className="tab-badge">{toPractice}</span>
          </motion.button>
        )}
      </nav>
    </div>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Avatar from './Avatar'
import AvatarBuilder from './AvatarBuilder'
import { streak } from '../lib/storage'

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

// A place opens when the one before it is done, or when the child already has stars in it.
export const worldUnlocked = (worlds, profile, wi) =>
  wi === 0 || worlds[wi - 1].levels.every((l) => (profile.stars[l.id] ?? 0) > 0) || worlds[wi].levels.some((l) => profile.stars[l.id])

export function TopBar({ profile, sound, onToggleSound, onSwitch, onMedals, onPrizes, onSaveAvatar }) {
  const [shop, setShop] = useState(false) // "Loja de visual"
  return (
    <div className="map-top">
      <AnimatePresence>
        {shop && <AvatarBuilder title="✨ Loja de visual" value={profile.avatar} profile={profile} onClose={() => setShop(false)} onSave={(v) => { onSaveAvatar?.(v); setShop(false) }} />}
      </AnimatePresence>
      <button className="player-chip" onClick={onSwitch} title="Trocar jogador">
        <Avatar value={profile.avatar} profileId={profile.id} className="chip-avatar" /> {profile.name}
      </button>
      <div className="chips">
        <div className="chip duo">
          <span className="streak" title="Dias seguidos jogando"><span aria-hidden="true">🔥</span>{streak(profile.days)}</span>
          <i aria-hidden="true" />
          <button className="coins" onClick={onPrizes} title="Meus pontos"><span aria-hidden="true">🪙</span>{profile.points ?? 0}</button>
        </div>
        {onSaveAvatar && <button className="chip shop-chip" onClick={() => setShop(true)} title="Loja de visual: monte seu avatar">✨</button>}
        <button className="chip" onClick={onMedals} title="Medalhas">🏅</button>
        <button className="chip" onClick={onToggleSound} title={sound ? 'Desligar efeitos' : 'Ligar efeitos'} aria-label="Efeitos sonoros">
          {sound ? '🔔' : '🔕'}
        </button>
      </div>
    </div>
  )
}

export function TabBar({ active, profile, missionDone, reviews = 0, onJourney, onMission, onGames, onPrizes, onPractice }) {
  const toPractice = Object.values(profile.mistakes).filter((n) => n > 0).length
  return (
    <nav className="tabbar" aria-label="Atalhos">
      <motion.button className={`tab ${active === 'journey' ? 'active' : ''}`} whileTap={{ scale: 0.9 }} onClick={onJourney}>
        <span className="tab-ico">🗺️</span>
        <span className="tab-label">Jornada</span>
      </motion.button>
      <motion.button className={`tab mission ${missionDone ? 'done' : ''}`} whileTap={{ scale: 0.9 }} onClick={onMission}>
        <span className="tab-ico">{missionDone ? '✅' : '⭐'}</span>
        <span className="tab-label">{missionDone ? 'Feita!' : 'Missão'}</span>
        {!missionDone && reviews > 0 && <span className="tab-badge" title="Palavras para revisar hoje">{reviews}</span>}
      </motion.button>
      <motion.button className={`tab ${active === 'games' ? 'active' : ''}`} whileTap={{ scale: 0.9 }} onClick={onGames}>
        <span className="tab-ico">🎮</span>
        <span className="tab-label">Jogos</span>
      </motion.button>
      <motion.button className={`tab ${active === 'prizes' ? 'active' : ''}`} whileTap={{ scale: 0.9 }} onClick={onPrizes}>
        <span className="tab-ico">🎁</span>
        <span className="tab-label">Prêmios</span>
        <span className="tab-badge info">{profile.points ?? 0}</span>
      </motion.button>
      {toPractice > 0 && (
        <motion.button className="tab" whileTap={{ scale: 0.9 }} onClick={onPractice}>
          <span className="tab-ico">💪</span>
          <span className="tab-label">Erros</span>
          <span className="tab-badge">{toPractice}</span>
        </motion.button>
      )}
    </nav>
  )
}

// One place of the journey: its 6 levels on a trail, plus its story.
export default function WorldMap({ worlds, worldIdx, setWorldIdx, profile, onPlay, onStory, story, top, tabs }) {
  const world = worlds[worldIdx]
  const levels = world.levels
  const unlocked = (i) => (i === 0 ? worldUnlocked(worlds, profile, worldIdx) : (profile.stars[levels[i - 1].id] ?? 0) > 0)
  const currentIdx = Math.max(0, levels.findIndex((l, i) => unlocked(i) && !profile.stars[l.id]))
  const allDone = levels.every((l) => profile.stars[l.id])
  const path = POS.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ')
  const nextOpen = worldIdx + 1 < worlds.length && worldUnlocked(worlds, profile, worldIdx + 1)
  const storyOpen = story && (profile.stars[levels[2].id] ?? 0) > 0
  const storyDone = story && profile.stories?.includes(story.id)

  return (
    <div className="map">
      <div className="map-header">
        {top}
        <div className="world-nav">
          <button className="icon-btn" disabled={worldIdx === 0} onClick={() => setWorldIdx(worldIdx - 1)} aria-label="Lugar anterior">◀</button>
          <AnimatePresence mode="wait">
            <motion.div key={world.id} className="world-title" initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 10, opacity: 0 }}>
              <span>{world.placeEmoji ?? world.emoji}</span>
              <div>
                <small>Lugar {worldIdx + 1} de {worlds.length} · {world.title}</small>
                <b>{world.place ?? world.subtitle}</b>
              </div>
            </motion.div>
          </AnimatePresence>
          <button className="icon-btn" disabled={worldIdx === worlds.length - 1} onClick={() => setWorldIdx(worldIdx + 1)} aria-label="Próximo lugar">▶</button>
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
            <div className="world-lock">🔒 Termine {worlds[worldIdx - 1].place} para chegar aqui</div>
          )}
          {story && (
            <motion.button className={`story-sign ${storyOpen ? '' : 'locked'} ${storyDone ? 'done' : ''}`} disabled={!storyOpen} onClick={() => onStory(story)}
              whileTap={storyOpen ? { scale: 0.9 } : {}} animate={storyOpen && !storyDone ? { rotate: [-3, 3, -3] } : {}} transition={{ repeat: Infinity, duration: 1.6 }}
              title={storyOpen ? story.pt : 'Ganhe estrelas na fase 3 para abrir a historinha'}>
              <span>{storyOpen ? story.emoji : '🔒'}</span>
              <small>{storyDone ? 'Historinha ✓' : 'Historinha'}</small>
            </motion.button>
          )}
          {allDone && (
            <motion.button className="next-world" whileTap={{ scale: 0.92 }} animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}
              onClick={() => nextOpen && setWorldIdx(worldIdx + 1)}>
              {nextOpen ? `Lugar completo! Ir para: ${worlds[worldIdx + 1].place} ➜` : '🎉 Você completou a jornada!'}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>

      {tabs}
    </div>
  )
}

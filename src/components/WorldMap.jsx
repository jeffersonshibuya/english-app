import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Avatar from './Avatar'
import AvatarBuilder from './AvatarBuilder'
import { streak } from '../lib/storage'
import { practiceKeys } from '../data/levels/index.js'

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
const CLOUD = 'M20 44a20 20 0 0 1 4-39.6A26 26 0 0 1 72 8a18 18 0 0 1 30 6 15 15 0 0 1-2 30z'
const SPARK = 'M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z'
// Smooth S-curves through the level spots (in the board's 0..100 box).
const trailPath = (pts) =>
  pts.map((p, i) => {
    if (!i) return `M ${p.x} ${p.y}`
    const q = pts[i - 1]
    const my = (q.y + p.y) / 2
    return `C ${q.x} ${my} ${p.x} ${my} ${p.x} ${p.y}`
  }).join(' ')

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

// Line icons for the tab bar (24x24, drawn with the current text color).
const ICONS = {
  journey: <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Zm0 0v14m6-12v14" />,
  games: <><path d="M7 7h10a4 4 0 0 1 4 4v3.5a2.5 2.5 0 0 1-4.4 1.6L15 14H9l-1.6 2.1A2.5 2.5 0 0 1 3 14.5V11a4 4 0 0 1 4-4Z" /><path d="M8 10v3M6.5 11.5h3" /><circle cx="15.5" cy="10.8" r=".6" /><circle cx="17.2" cy="12.6" r=".6" /></>,
  prizes: <><rect x="4" y="9" width="16" height="11" rx="2" /><path d="M3 9h18M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9Zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9Z" /></>,
  practice: <path d="M4 9v6M20 9v6M7 7v10M17 7v10M7 12h10" />,
  star: <path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
}
const Icon = ({ name }) => (
  <svg className="tab-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
)

function Tab({ id, icon, label, onClick, badge, info, active }) {
  return (
    <motion.button className={`tab tab-${id} ${active === id ? 'active' : ''}`} whileTap={{ scale: 0.9 }} onClick={onClick} aria-current={active === id ? 'page' : undefined}>
      <span className="tab-ico"><Icon name={icon} /></span>
      <span className="tab-label">{label}</span>
      {badge != null && <span className={`tab-badge ${info ? 'info' : ''}`}>{badge}</span>}
    </motion.button>
  )
}

// Bottom bar: a compact floating bar; the tab being viewed pops out of it.
export function TabBar({ active, profile, missionDone, reviews = 0, onJourney, onMission, onGames, onPrizes, onPractice }) {
  const toPractice = practiceKeys(profile.mistakes).length
  return (
    <nav className="tabbar" aria-label="Atalhos">
      <Tab active={active} id="journey" icon="journey" label="Jornada" onClick={onJourney} />
      <motion.button className={`tab mission ${missionDone ? 'done' : ''}`} whileTap={{ scale: 0.9 }} onClick={onMission}>
        <span className="tab-ico"><Icon name={missionDone ? 'check' : 'star'} /></span>
        <span className="tab-label">{missionDone ? 'Feita!' : 'Missão'}</span>
        {!missionDone && reviews > 0 && <span className="tab-badge" title="Palavras para revisar hoje">{reviews}</span>}
      </motion.button>
      <Tab active={active} id="games" icon="games" label="Jogos" onClick={onGames} />
      <Tab active={active} id="prizes" icon="prizes" label="Prêmios" onClick={onPrizes} badge={profile.points ?? 0} info />
      {toPractice > 0 && <Tab active={active} id="practice" icon="practice" label="Erros" onClick={onPractice} badge={toPractice} />}
    </nav>
  )
}

// One place of the journey: its 6 levels on a trail through a little landscape, plus its story.
export default function WorldMap({ worlds, worldIdx, setWorldIdx, profile, onPlay, onStory, story, tabs, onBack }) {
  const world = worlds[worldIdx]
  const levels = world.levels
  const unlocked = (i) => (i === 0 ? worldUnlocked(worlds, profile, worldIdx) : (profile.stars[levels[i - 1].id] ?? 0) > 0)
  const currentIdx = Math.max(0, levels.findIndex((l, i) => unlocked(i) && !profile.stars[l.id]))
  const allDone = levels.every((l) => profile.stars[l.id])
  const doneUpTo = allDone ? levels.length - 1 : currentIdx // the trail is gold up to here
  const nextOpen = worldIdx + 1 < worlds.length && worldUnlocked(worlds, profile, worldIdx + 1)
  const storyOpen = story && (profile.stars[levels[2].id] ?? 0) > 0
  const storyDone = story && profile.stories?.includes(story.id)
  const total = levels.reduce((n, l) => n + (profile.stars[l.id] ?? 0), 0)
  const night = world.theme === 'night'

  return (
    <div className="map lmap">
      <div className="map-header plain">
        <div className="lhead">
          <button className="lhead-back" onClick={onBack} aria-label="Voltar para Minha jornada">‹</button>
          <div className="lhead-title">
            <small>Lugar {worldIdx + 1}</small>
            <h1>{world.place ?? world.subtitle}</h1>
          </div>
          <span className="lhead-stars" title="Estrelas neste lugar">★ {total}/{levels.length * 3}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={world.id} className={`lscene ltheme-${world.theme}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.3 }}>
          <svg className="lhills" viewBox="0 0 390 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 230 C80 200 150 210 210 225 C280 242 340 210 390 202 V600 H0 Z" fill="var(--h1)" />
            <path d="M0 300 C90 260 200 282 260 300 C320 318 360 292 390 280 V600 H0 Z" fill="var(--h2)" />
            <path d="M0 420 C110 378 230 390 300 416 C340 430 370 426 390 420 V600 H0 Z" fill="var(--h3)" />
            <path d="M-40 590 C60 470 330 470 430 590 V600 H-40 Z" fill="var(--h4)" />
          </svg>
          {night ? <span className="lsun moon" aria-hidden="true">🌙</span> : (
            <svg className="lsun" viewBox="0 0 84 84" aria-hidden="true">
              <g stroke="#FFD54A" strokeWidth="5" strokeLinecap="round"><path d="M42 4v10M42 70v10M4 42h10M70 42h10M15 15l7 7M62 62l7 7M15 69l7-7M62 22l7-7" /></g>
              <circle cx="42" cy="42" r="20" fill="#FFD54A" />
            </svg>
          )}
          <svg className="lcloud k1" viewBox="0 0 120 44" aria-hidden="true"><path d={CLOUD} /></svg>
          <svg className="lcloud k2" viewBox="0 0 120 44" aria-hidden="true"><path d={CLOUD} /></svg>
          {!night && (
            <svg className="lballoon" viewBox="0 0 34 64" aria-hidden="true"><ellipse cx="17" cy="17" rx="15" ry="17" fill="#FF5A7A" /><ellipse cx="11" cy="11" rx="4" ry="6" fill="#fff" opacity=".45" /><path d="M14 34h6l-3 4z" fill="#E23B5E" /><path d="M17 38c-4 8 4 14 0 24" stroke="#3B6FD9" strokeWidth="2" fill="none" /></svg>
          )}
          <svg className="lspark s1" viewBox="0 0 24 24" aria-hidden="true"><path d={SPARK} fill="#FFD54A" /></svg>
          <svg className="lspark s2" viewBox="0 0 24 24" aria-hidden="true"><path d={SPARK} fill="#fff" /></svg>
          {(world.deco ?? []).map((d, i) => (
            <div key={i} className={`deco ${DECO_POS[i]}`} aria-hidden="true">{d}</div>
          ))}

          <svg className="lpath" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className="road" d={trailPath(POS)} />
            <path className="dash" d={trailPath(POS)} />
            {doneUpTo > 0 && (
              <>
                <motion.path className="road gold" d={trailPath(POS.slice(0, doneUpTo + 1))} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
                <path className="dash gold" d={trailPath(POS.slice(0, doneUpTo + 1))} />
              </>
            )}
          </svg>

          {levels.map((l, i) => {
            const open = unlocked(i)
            const s = profile.stars[l.id] ?? 0
            const isCurrent = open && i === currentIdx && !allDone
            const boss = i === levels.length - 1
            const state = isCurrent ? 'current' : s ? 'done' : open ? 'open' : 'locked'
            return (
              <motion.div key={l.id} className={`lnode-wrap ${boss ? 'boss' : ''}`} style={{ left: `${POS[i].x}%`, top: `${POS[i].y}%`, x: '-50%', y: '-50%' }}
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.15 + i * 0.08, type: 'spring' }}>
                {isCurrent && <span className="lnode-pulse" aria-hidden="true" />}
                {isCurrent && <div className="lnode-mascot"><Mascot size={44} /></div>}
                <motion.button className={`lnode ${state}`} disabled={!open} whileTap={open ? { scale: 0.9 } : {}} onClick={() => onPlay(i)}
                  aria-label={`${l.title}${open ? '' : ', bloqueado'}${s ? `, ${s} de 3 estrelas` : ''}`}>
                  <span className="lnode-face">{l.icon}</span>
                  {state === 'locked' && <span className="lbadge lock" aria-hidden="true">🔒</span>}
                  {state === 'done' && <span className="lbadge check" aria-hidden="true">✓</span>}
                </motion.button>
                <div className={`lnode-label ${state}`}>
                  {l.title}
                  <span className="lnode-stars" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={n <= s ? 'on' : ''}>★</i>)}</span>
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
              onClick={() => (nextOpen ? setWorldIdx(worldIdx + 1) : onBack?.())}>
              {nextOpen ? `Lugar completo! Ir para: ${worlds[worldIdx + 1].place} ➜` : '🎉 Você completou a jornada!'}
            </motion.button>
          )}
        </motion.div>
      </AnimatePresence>

      {tabs}
    </div>
  )
}

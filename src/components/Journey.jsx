import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Mascot from './Mascot'
import { worldUnlocked } from './WorldMap'

const SOON = [['🍽️', 'Restaurante'], ['🏥', 'Hospital'], ['✈️', 'Aeroporto']]

// The journey through town: each place teaches a new theme. Tap a place to open its levels.
export default function Journey({ worlds, profile, onOpen, top, tabs }) {
  const stars = (w) => w.levels.reduce((n, l) => n + (profile.stars[l.id] ?? 0), 0)
  const open = worlds.map((_, i) => worldUnlocked(worlds, profile, i))
  const done = (w) => w.levels.every((l) => profile.stars[l.id])
  const current = Math.max(0, worlds.findIndex((w, i) => open[i] && !done(w)))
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
            <h1>Minha jornada</h1>
            <span className="jt-count">{doneCount} / {worlds.length} lugares</span>
          </div>
          <small>Visite cada lugar da cidade e aprenda inglês por lá!</small>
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
                  <div className="place-bar"><span style={{ width: `${(n / 18) * 100}%` }} /></div>
                  <small>★ {n}/18</small>
                </div>
                {isCur && (
                  <button className="tcard-go" onClick={() => onOpen(i)}>▶ {n ? 'Continuar' : 'Começar'}</button>
                )}
              </div>
            </motion.div>
          )
        })}
        {SOON.map(([e, name], i) => {
          const k = worlds.length + i
          return (
            <div key={name} className={`tstop ${k % 2 ? 'right' : 'left'} soon`}>
              <Link from={k % 2 ? 'left' : 'right'} />
              <div className="tnode-wrap">
                <div className="tnode locked"><span className="tnode-face"><span className="place-emoji">{e}</span></span></div>
              </div>
              <div className="tcard locked"><span className="tcard-tag">Em breve</span><b>{name}</b></div>
            </div>
          )
        })}
      </div>
      {tabs}
    </div>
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

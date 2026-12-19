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

  return (
    <div className="map journey">
      <div className="map-header">
        {top}
        <div className="journey-title">
          <b>🗺️ Minha jornada</b>
          <small>Visite cada lugar da cidade e aprenda inglês por lá!</small>
        </div>
      </div>

      <div className="road">
        {worlds.map((w, i) => {
          const isOpen = open[i]
          const isCur = i === current
          const n = stars(w)
          return (
            <motion.div key={w.id} ref={isCur ? ref : null} className={`stop ${i % 2 ? 'right' : 'left'}`}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <motion.button className={`place theme-${w.theme} ${isOpen ? '' : 'locked'} ${isCur ? 'current' : ''} ${done(w) ? 'done' : ''}`}
                disabled={!isOpen} onClick={() => onOpen(i)} whileTap={isOpen ? { scale: 0.94 } : {}} whileHover={isOpen ? { y: -4 } : {}}>
                {isCur && <span className="place-mascot"><Mascot size={36} /></span>}
                <span className="place-emoji">{isOpen ? w.placeEmoji : '🔒'}</span>
              </motion.button>
              <div className="place-info">
                <small>Lugar {i + 1}</small>
                <b>{w.place}</b>
                <span>{w.title}</span>
                <div className="place-bar"><span style={{ width: `${(n / 18) * 100}%` }} /></div>
                <small className="place-stars">★ {n}/18 {done(w) ? '· completo!' : ''}</small>
              </div>
            </motion.div>
          )
        })}
        {SOON.map(([e, name], i) => (
          <div key={name} className={`stop ${(worlds.length + i) % 2 ? 'right' : 'left'} soon`}>
            <div className="place locked"><span className="place-emoji">{e}</span></div>
            <div className="place-info"><b>{name}</b><span>Em breve</span></div>
          </div>
        ))}
      </div>
      {tabs}
    </div>
  )
}

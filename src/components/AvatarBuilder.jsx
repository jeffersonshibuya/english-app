import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import Avatar from './Avatar'
import { CATEGORIES } from '../data/avatarParts'
import { decodeLook, encodeLook, isLook, lockOf, nextUnlock, progressOf, randomLook, UNIT, needText } from '../lib/avatarLook'
import { sfx } from '../lib/sfx'

// "Monte seu avatar" / "Loja de visual": pick each part; locked parts open with progress
// (stars, medals, days played). Nothing is spent, so the real-prize points are never touched.
export default function AvatarBuilder({ value, profile, title = '✨ Monte seu avatar', onSave, onClose }) {
  const progress = useMemo(() => progressOf(profile), [profile])
  const [look, setLook] = useState(() => decodeLook(isLook(value) ? value : null))
  const [tab, setTab] = useState(CATEGORIES[0].key)
  const [hint, setHint] = useState('')
  const cat = CATEGORIES.find((c) => c.key === tab)
  const current = encodeLook(look)
  const next = nextUnlock(progress)

  const pick = (key, item) => {
    const lock = lockOf(item, progress)
    if (lock) {
      setHint(`🔒 ${item.name}: ${lock.left === 1 ? 'falta' : 'faltam'} ${needText(lock.kind, lock.left)} (você tem ${lock.have} de ${lock.need}).`)
      sfx.wrong()
      return
    }
    setHint('')
    setLook((l) => ({ ...l, [key]: item.id }))
  }

  const Tile = ({ k, item, swatch }) => {
    const lock = lockOf(item, progress)
    const on = look[k] === item.id
    const preview = swatch ? null : encodeLook({ ...look, [k]: item.id })
    return (
      <motion.button type="button" whileTap={{ scale: 0.9 }} className={`ab-tile ${on ? 'on' : ''} ${lock ? 'locked' : ''} ${swatch ? 'swatch' : ''}`}
        onClick={() => pick(k, item)} title={item.name} aria-label={`${item.name}${lock ? ' (bloqueado)' : ''}`} aria-pressed={on}>
        {swatch ? <span className="ab-color" style={{ background: item.color }} /> : <Avatar value={preview} className="ab-mini" />}
        {!swatch && <small>{item.name}</small>}
        {lock && <span className="ab-lock">🔒 {lock.need} {UNIT[lock.kind]}</span>}
      </motion.button>
    )
  }

  // Portal: the top bar is sticky with a blur, which would trap a fixed overlay under the tab bar.
  return createPortal(
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal ab" initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        <div className="ab-top">
          <motion.div key={current} className="ab-preview" initial={{ scale: 0.92 }} animate={{ scale: 1 }}>
            <Avatar value={current} className="ab-big" />
          </motion.div>
          <div className="ab-side">
            <div className="ab-have">
              <span>⭐ {progress.stars}</span>
              <span>🏅 {progress.medals}</span>
              <span>📅 {progress.days}</span>
            </div>
            {next && (
              <p className="ab-next">
                Próximo: <b>{next.item.name}</b>
                <span className="ab-bar"><i style={{ width: `${Math.min(100, (next.lock.have / next.lock.need) * 100)}%` }} /></span>
                {next.lock.left === 1 ? 'falta' : 'faltam'} {needText(next.lock.kind, next.lock.left)}
              </p>
            )}
            <button type="button" className="btn btn-light ab-rand" onClick={() => { setLook(decodeLook(randomLook(progress))); setHint('') }}>🎲 Surpresa</button>
          </div>
        </div>

        <div className="ab-tabs" role="tablist">
          {CATEGORIES.map((c) => (
            <button key={c.key} role="tab" aria-selected={tab === c.key} className={`ab-tab ${tab === c.key ? 'on' : ''}`} onClick={() => { setTab(c.key); setHint('') }}>
              <span>{c.icon}</span>
              <small>{c.label}</small>
            </button>
          ))}
        </div>

        <div className="ab-grid-wrap">
          {cat.colors && (
            <div className="ab-swatches">
              {cat.colors.items.map((item) => <Tile key={item.id} k={cat.colors.key} item={item} swatch />)}
            </div>
          )}
          <div className={`ab-grid ${cat.swatch ? 'swatches' : ''}`}>
            {cat.items.map((item) => <Tile key={item.id} k={cat.key} item={item} swatch={cat.swatch} />)}
          </div>
        </div>
        {hint && <p className="ab-hint" role="status">{hint}</p>}

        <div className="row ab-actions">
          <button type="button" className="btn btn-ghost dark-ghost" onClick={onClose}>Cancelar</button>
          <button type="button" className="btn btn-primary" onClick={() => { sfx.tap(); onSave(current) }}>Salvar ✓</button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  )
}

import { lazy, Suspense, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import Avatar from './Avatar'
import { TABS, CUSTOM_COLOR, TOP_COLORS } from '../data/avatarParts'
import { decodeLook, encodeLook, isHex, isLook, lockOf, nextUnlock, progressOf, randomLook, UNIT, needText } from '../lib/avatarLook'
import { sfx } from '../lib/sfx'

// Loaded only when the kid taps "Usar minha foto" (the photo stays on this device).
const PhotoStudio = lazy(() => import('../photo/PhotoStudio'))

// "Monte seu avatar" / "Loja de visual": pick each part; locked parts open with progress
// (stars, medals, days played). Nothing is spent, so the real-prize points are never touched.
export default function AvatarBuilder({ value, profile, title = '✨ Monte seu avatar', onSave, onClose }) {
  const progress = useMemo(() => progressOf(profile), [profile])
  const [look, setLook] = useState(() => decodeLook(isLook(value) ? value : null))
  const [tab, setTab] = useState(TABS[0].id)
  const [hint, setHint] = useState('')
  const [studio, setStudio] = useState(false)
  const current = encodeLook(look)
  const next = nextUnlock(progress)
  const customLock = lockOf(CUSTOM_COLOR, progress)
  const topColor = isHex(look.topColor) ? look.topColor : TOP_COLORS.find((c) => c.id === look.topColor)?.color

  const lockHint = (item, lock) => {
    setHint(`🔒 ${item.name}: ${lock.left === 1 ? 'falta' : 'faltam'} ${needText(lock.kind, lock.left)} (você tem ${lock.have} de ${lock.need}).`)
    sfx.wrong()
  }

  const pick = (key, item) => {
    const lock = lockOf(item, progress)
    if (lock) return lockHint(item, lock)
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
        {swatch
          ? <span className={`ab-color ${item.color ? '' : 'auto'}`} style={{ background: item.color ?? topColor }}>{item.color ? '' : '='}</span>
          : <Avatar value={preview} className="ab-mini" />}
        {!swatch && <small>{item.name}</small>}
        {lock && <span className="ab-lock">🔒 {lock.need} {UNIT[lock.kind]}</span>}
      </motion.button>
    )
  }

  // "Cor livre": the native color picker, once unlocked; saved as a checked '#rrggbb'.
  const Custom = ({ k, items }) => {
    const v = look[k]
    const hex = isHex(v) ? v : (items.find((i) => i.id === v)?.color ?? topColor ?? '#888888')
    if (customLock) {
      return (
        <button type="button" className="ab-tile swatch locked ab-custom" onClick={() => lockHint(CUSTOM_COLOR, customLock)} aria-label="Cor livre (bloqueado)" title="Cor livre">
          <span className="ab-color rainbow">🎨</span>
          <span className="ab-lock">🔒 {customLock.need} {UNIT[customLock.kind]}</span>
        </button>
      )
    }
    return (
      <label className={`ab-tile swatch ab-custom ${isHex(v) ? 'on' : ''}`} title="Cor livre">
        <span className="ab-color rainbow" style={isHex(v) ? { background: v } : undefined}>🎨</span>
        <input type="color" value={hex} aria-label="Escolher qualquer cor"
          onChange={(e) => { if (isHex(e.target.value)) { setHint(''); setLook((l) => ({ ...l, [k]: e.target.value.toLowerCase() })) } }} />
      </label>
    )
  }

  const cur = TABS.find((t) => t.id === tab)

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
            <Avatar value={current} profileId={profile?.id} className="ab-big" animated />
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
            <div className="ab-side-btns">
              <button type="button" className="btn btn-light ab-rand" onClick={() => { setLook(decodeLook(randomLook(progress, look))); setHint('') }}>🎲 Surpresa</button>
              <button type="button" className="btn btn-light ab-photo" onClick={() => { sfx.tap(); setStudio(true) }}>📷 Usar minha foto</button>
            </div>
          </div>
        </div>

        <div className="ab-tabs" role="tablist">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={`ab-tab ${tab === t.id ? 'on' : ''}`} onClick={() => { setTab(t.id); setHint('') }}>
              <span>{t.icon}</span>
              <small>{t.label}</small>
            </button>
          ))}
        </div>

        <div className="ab-grid-wrap">
          {cur.sections.map((s) => (
            <section key={s.key} className="ab-section">
              {cur.sections.length > 1 && <h3 className="ab-sec-title">{s.label}</h3>}
              {s.kind === 'color' ? (
                <div className="ab-swatches">
                  {s.items.map((item) => <Tile key={item.id} k={s.key} item={item} swatch />)}
                  <Custom k={s.key} items={s.items} />
                </div>
              ) : (
                <div className="ab-grid">
                  {s.items.map((item) => <Tile key={item.id} k={s.key} item={item} />)}
                </div>
              )}
            </section>
          ))}
        </div>
        {hint && <p className="ab-hint" role="status">{hint}</p>}

        <div className="row ab-actions">
          <button type="button" className="btn btn-ghost dark-ghost" onClick={onClose}>Cancelar</button>
          <button type="button" className="btn btn-primary" onClick={() => { sfx.tap(); onSave(current) }}>Salvar ✓</button>
        </div>
      </motion.div>

      {studio && (
        // Clicks inside the studio must not reach the backdrop (which closes the builder).
        <div className="ab-studio" onClick={(e) => e.stopPropagation()}>
        <Suspense fallback={<div className="modal-bg"><div className="modal">Carregando…</div></div>}>
          <PhotoStudio
            profileId={profile?.id}
            look={look}
            onDone={(nextLook) => {
              setLook(decodeLook(typeof nextLook === 'string' ? nextLook : encodeLook({ ...look, ...nextLook })))
              setStudio(false)
            }}
            onClose={() => setStudio(false)}
          />
        </Suspense>
        </div>
      )}
    </motion.div>,
    document.body
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HOW_TO_EARN, DEFAULT_REWARDS } from '../data/points'
import { sfx } from '../lib/sfx'
import { wishList, wishRewards, MAX_PENDING } from '../lib/wishes'
import { askList, reserved, pendingTrade } from '../lib/asks'
import EmojiPicker from './EmojiPicker'

const fmtDate = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })

export default function Prizes({ profile, rewards, onRedeem, onWish, onBack, profiles = [], family, tabs }) {
  // Family goal: points every child earns (after the goal was set) count together.
  const famPts = profiles.reduce((n, p) => n + Math.max(0, (p.pointsTotal ?? 0) - (family.base?.[p.id] ?? 0)), 0)
  const famDone = famPts >= family.cost
  const [done, setDone] = useState(null)
  // points held by trades the parents haven't answered yet can't be used twice
  const held = reserved(profile)
  const points = (profile.points ?? 0) - held
  // the family's prizes plus the ones this child asked for and the parents approved
  const list = [...rewards, ...wishRewards(profile)].sort((a, b) => a.cost - b.cost)
  const [asking, setAsking] = useState(false)
  // what this child is waiting for, and recent answers that were "no"
  const [week] = useState(() => new Date(Date.now() - 7 * 864e5).toISOString())
  const waiting = [
    ...wishList(profile).filter((w) => w.status === 'pending' || (w.status === 'declined' && (w.decidedAt ?? w.at) > week)).map((w) => ({ ...w, label: w.status === 'pending' ? '⏳ Pedido de prêmio: esperando os pais' : `🙅 Os pais não aprovaram${w.note ? `: ${w.note}` : ''}` })),
    ...askList(profile).filter((a) => a.kind === 'trade' && (a.status === 'pending' || (a.status === 'declined' && (a.decidedAt ?? a.at) > week))).map((a) => ({ ...a, label: a.status === 'pending' ? `⏳ Troca de ${a.cost} pontos: esperando os pais` : `🙅 Troca não confirmada${a.note ? `: ${a.note}` : ''}` })),
  ].sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 5)
  const pending = wishList(profile).filter((w) => w.status === 'pending').length

  return (
    <div className="prizes">
      <div className="level-top">
        <button className="icon-btn" onClick={onBack} aria-label="Voltar ao mapa">✕</button>
        <h1 className="puzzle-title">🎁 Prêmios</h1>
      </div>

      <motion.div className="wallet" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <span className="wallet-coin">🪙</span>
        <div>
          <small>{profile.name}, você tem</small>
          <b>{points} pontos</b>
          {held > 0 && <small>+ {held} guardados em trocas esperando os pais</small>}
        </div>
      </motion.div>

      <div className="wish-box">
        <div className="wish-head">
          <div>
            <b>🌟 Quer um prêmio diferente?</b>
            <small>Peça aqui. Os pais olham, aprovam e dizem quantos pontos vale.</small>
          </div>
          <button className="btn btn-primary reward-btn" disabled={pending >= MAX_PENDING} onClick={() => setAsking(true)}
            title={pending >= MAX_PENDING ? `Você já tem ${MAX_PENDING} pedidos esperando` : undefined}>Pedir</button>
        </div>
        {waiting.map((w) => (
          <div key={w.id} className={`wish-item ${w.status}`}>
            <span className="wish-emoji">{w.emoji}</span>
            <span className="wish-name"><b>{w.name}</b><small>{w.label}</small></span>
          </div>
        ))}
      </div>

      <motion.div className={`family-goal ${famDone ? 'can' : ''}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <span className="reward-emoji">{family.emoji}</span>
        <div className="reward-info">
          <small>👨‍👩‍👧‍👦 Meta da família: todos juntos</small>
          <b>{family.name}</b>
          <div className="reward-bar"><span style={{ width: `${Math.min(100, (famPts / family.cost) * 100)}%` }} /></div>
          <small>{famDone ? 'Meta alcançada! 🎉 Os pais confirmam na Área dos pais.' : `${famPts} de ${family.cost} pontos (os pontos de cada um não diminuem)`}</small>
        </div>

      </motion.div>

      <AnimatePresence>
        {done && (
          <motion.div className="prize-card" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <span className="prize-big">{done.emoji}</span>
            <b>{done.name}</b>
            <span>Pedido enviado! Quando os pais confirmarem, o prêmio é seu. 🎉</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="reward-list">
        {list.map((r, i) => {
          const wait = pendingTrade(profile, r.id)
          const can = !wait && points >= r.cost
          const pct = Math.min(100, Math.round((points / r.cost) * 100))
          return (
            <motion.div key={r.id} className={`reward ${can ? 'can' : ''}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
              <span className="reward-emoji">{r.emoji}</span>
              <div className="reward-info">
                {r.mine && <small className="wish-tag">✨ Seu pedido</small>}
                <b>{r.name}</b>
                <div className="reward-bar"><span style={{ width: `${pct}%` }} /></div>
                <small>{wait ? '⏳ Esperando os pais confirmarem' : can ? 'Você já pode trocar!' : `Faltam ${r.cost - points} pontos`}</small>
              </div>
              <div className="reward-side">
                <span className="reward-cost">🪙 {r.cost}</span>
                <button className="btn btn-primary reward-btn" disabled={!can} onClick={() => {
                  onRedeem(r)
                  setDone(r)
                  setTimeout(() => setDone(null), 2600)
                  sfx.win()
                }}>Trocar</button>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="how-earn">
        <h2>Como ganhar pontos</h2>
        {HOW_TO_EARN.map(([ico, txt]) => (
          <p key={txt}><span>{ico}</span> {txt}</p>
        ))}
      </div>

      {profile.redeemed?.length > 0 && (
        <div className="how-earn">
          <h2>Prêmios que você já ganhou</h2>
          {[...profile.redeemed].reverse().map((h, i) => (
            <p key={i}><span>{h.emoji}</span> {h.name} <small>({fmtDate(h.date)}, {h.cost} pontos)</small></p>
          ))}
        </div>
      )}

      <p className="prizes-note">🔒 Os pais confirmam as trocas e mudam os prêmios na Área dos pais.</p>

      <AnimatePresence>
        {asking && <WishForm name={profile.name} onClose={() => setAsking(false)} onSend={(w) => { onWish(w); setAsking(false); sfx.win?.() }} />}
      </AnimatePresence>
      {tabs}
    </div>
  )
}

export function RewardEditor({ rewards, family, onSave }) {
  const [rows, setRows] = useState(rewards)
  const [fam, setFam] = useState(family)
  const [picking, setPicking] = useState(null) // row index, or 'fam'
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const valid = rows.filter((r) => r.name.trim() && Number(r.cost) > 0)
  return (
    <form className="reward-editor" onSubmit={(e) => { e.preventDefault(); onSave(valid.map((r) => ({ ...r, name: r.name.trim(), cost: Math.round(Number(r.cost)) })), { emoji: fam.emoji, name: fam.name.trim() || family.name, cost: Math.max(1, Math.round(Number(fam.cost) || family.cost)) }) }}>
      <p className="modal-sub">Vale para todos os jogadores da família. Dica: com estudo todo dia, uma criança junta uns 40 a 60 pontos por dia.</p>
      {rows.map((r, i) => (
        <div key={r.id} className="reward-row">
          <button type="button" className={`emoji-in ${picking === i ? 'on' : ''}`} onClick={() => setPicking(picking === i ? null : i)} aria-label={`Trocar figura de ${r.name || 'prêmio'}`}>{r.emoji}</button>
          <input className="name-in" value={r.name} maxLength={40} onChange={(e) => set(i, 'name', e.target.value)} aria-label="Prêmio" placeholder="Prêmio" />
          <input className="cost-in" value={r.cost} inputMode="numeric" onChange={(e) => set(i, 'cost', e.target.value.replace(/\D/g, ''))} aria-label="Pontos" />
          <button type="button" className="icon-btn dark" onClick={() => { setRows(rows.filter((_, j) => j !== i)); setPicking(null) }} aria-label="Remover">🗑️</button>
          {picking === i && <EmojiPicker value={r.emoji} onPick={(e) => { set(i, 'emoji', e); setPicking(null) }} />}
        </div>
      ))}
      <p className="modal-sub"><b>Meta da família</b> (os pontos dos irmãos somam juntos; mudar a meta recomeça a contagem):</p>
      <div className="reward-row">
        <button type="button" className={`emoji-in ${picking === 'fam' ? 'on' : ''}`} onClick={() => setPicking(picking === 'fam' ? null : 'fam')} aria-label="Trocar figura da meta">{fam.emoji}</button>
        <input className="name-in" value={fam.name} maxLength={40} onChange={(e) => setFam({ ...fam, name: e.target.value })} aria-label="Meta da família" />
        <input className="cost-in" value={fam.cost} inputMode="numeric" onChange={(e) => setFam({ ...fam, cost: e.target.value.replace(/\D/g, '') })} aria-label="Pontos da meta" />
        {picking === 'fam' && <EmojiPicker value={fam.emoji} onPick={(e) => { setFam({ ...fam, emoji: e }); setPicking(null) }} />}
      </div>
      <div className="editor-actions">
        <button type="button" className="btn dark-ghost" onClick={() => { setRows([...rows, { id: `r${Date.now()}`, emoji: '🎁', name: '', cost: 300 }]); setPicking(rows.length) }}>+ Novo prêmio</button>
        <button type="button" className="btn dark-ghost" onClick={() => setRows(DEFAULT_REWARDS)}>Voltar ao padrão</button>
        <button className="btn btn-primary">Salvar</button>
      </div>
    </form>
  )
}


// The child writes what they want; it goes to the parents' area ("Pedidos") to be approved.
function WishForm({ name, onClose, onSend }) {
  const [emoji, setEmoji] = useState('🎁')
  const [what, setWhat] = useState('')
  const [why, setWhy] = useState('')
  const ok = what.trim().length >= 2
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.form className="modal wish-form" initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => { e.preventDefault(); if (ok) onSend({ emoji, name: what, why }) }}>
        <h2>🌟 Pedir um prêmio</h2>
        <p className="modal-sub">{name}, o que você quer ganhar? Os pais vão ver o pedido.</p>
        <EmojiPicker value={emoji} onPick={setEmoji} label="Figura do prêmio" />
        <input className="type-input wish-input" value={what} maxLength={40} onChange={(e) => setWhat(e.target.value)} placeholder="Ex.: Ir ao parque de trampolim" autoFocus aria-label="O que você quer" />
        <input className="type-input wish-input" value={why} maxLength={80} onChange={(e) => setWhy(e.target.value)} placeholder="Por quê? (opcional)" aria-label="Por quê" />
        <div className="editor-actions">
          <button type="button" className="btn dark-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" disabled={!ok}>Enviar pedido</button>
        </div>
      </motion.form>
    </motion.div>
  )
}

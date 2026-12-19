import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import ParentGate from './ParentGate'
import { HOW_TO_EARN, DEFAULT_REWARDS } from '../data/points'
import { sfx } from '../lib/sfx'

const fmtDate = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })

export default function Prizes({ profile, rewards, onRedeem, onSaveRewards, onBack }) {
  const [trade, setTrade] = useState(null) // reward being traded
  const [edit, setEdit] = useState(false)
  const [done, setDone] = useState(null)
  const points = profile.points ?? 0
  const list = [...rewards].sort((a, b) => a.cost - b.cost)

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
        </div>
      </motion.div>

      <AnimatePresence>
        {done && (
          <motion.div className="prize-card" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
            <span className="prize-big">{done.emoji}</span>
            <b>{done.name}</b>
            <span>Prêmio trocado! Aproveite! 🎉</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="reward-list">
        {list.map((r, i) => {
          const can = points >= r.cost
          const pct = Math.min(100, Math.round((points / r.cost) * 100))
          return (
            <motion.div key={r.id} className={`reward ${can ? 'can' : ''}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
              <span className="reward-emoji">{r.emoji}</span>
              <div className="reward-info">
                <b>{r.name}</b>
                <div className="reward-bar"><span style={{ width: `${pct}%` }} /></div>
                <small>{can ? 'Você já pode trocar!' : `Faltam ${r.cost - points} pontos`}</small>
              </div>
              <div className="reward-side">
                <span className="reward-cost">🪙 {r.cost}</span>
                <button className="btn btn-primary reward-btn" disabled={!can} onClick={() => setTrade(r)}>Trocar</button>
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

      <button className="link-btn dark" onClick={() => setEdit(true)}>🔒 Pais: editar prêmios</button>

      <AnimatePresence>
        {trade && (
          <ParentGate title={`${trade.emoji} Trocar prêmio`} onClose={() => setTrade(null)}>
            <div className="gate">
              <p>Trocar {trade.cost} pontos de {profile.name} por <b>{trade.name}</b>?</p>
              <button className="btn btn-primary" onClick={() => {
                onRedeem(trade)
                setDone(trade)
                setTrade(null)
                sfx.win()
                confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } })
              }}>Confirmar troca</button>
            </div>
          </ParentGate>
        )}
        {edit && (
          <ParentGate title="🎁 Prêmios" onClose={() => setEdit(false)}>
            <RewardEditor rewards={rewards} onSave={(l) => { onSaveRewards(l); setEdit(false) }} />
          </ParentGate>
        )}
      </AnimatePresence>
    </div>
  )
}

function RewardEditor({ rewards, onSave }) {
  const [rows, setRows] = useState(rewards)
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)))
  const valid = rows.filter((r) => r.name.trim() && Number(r.cost) > 0)
  return (
    <form className="reward-editor" onSubmit={(e) => { e.preventDefault(); onSave(valid.map((r) => ({ ...r, name: r.name.trim(), cost: Math.round(Number(r.cost)) }))) }}>
      <p className="modal-sub">Vale para todos os jogadores deste aparelho. Dica: com estudo todo dia, uma criança junta uns 40 a 60 pontos por dia.</p>
      {rows.map((r, i) => (
        <div key={r.id} className="reward-row">
          <input className="emoji-in" value={r.emoji} maxLength={4} onChange={(e) => set(i, 'emoji', e.target.value)} aria-label="Emoji" />
          <input className="name-in" value={r.name} maxLength={40} onChange={(e) => set(i, 'name', e.target.value)} aria-label="Prêmio" placeholder="Prêmio" />
          <input className="cost-in" value={r.cost} inputMode="numeric" onChange={(e) => set(i, 'cost', e.target.value.replace(/\D/g, ''))} aria-label="Pontos" />
          <button type="button" className="icon-btn dark" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label="Remover">🗑️</button>
        </div>
      ))}
      <div className="editor-actions">
        <button type="button" className="btn dark-ghost" onClick={() => setRows([...rows, { id: `r${Date.now()}`, emoji: '🎁', name: '', cost: 300 }])}>+ Novo prêmio</button>
        <button type="button" className="btn dark-ghost" onClick={() => setRows(DEFAULT_REWARDS)}>Voltar ao padrão</button>
        <button className="btn btn-primary">Salvar</button>
      </div>
    </form>
  )
}

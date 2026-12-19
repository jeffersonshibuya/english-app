import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Avatar, { isImage, imageToAvatar } from './Avatar'
import InstallButton from './InstallButton'
import FamilyCloud from './FamilyCloud'
import { exportCode, importCode } from '../lib/storage'

const AVATARS = ['🦊', '🐯', '🐼', '🦄', '🐲', '🐨', '🦖', '🐙', '🦈', '🐧', '🦁', '🐸', '🐵', '🦉', '🐱', '🐶', '🦋', '🐢', '🚀', '⚽', '🎮', '🦸', '🧙', '👸',
  // themed: speedy hedgehog, spider hero, pirate, friendly monsters, ogre, spinning battle
  '🦔', '🕷️', '🕸️', '🏴‍☠️', '👒', '👾', '👹', '👻', '🧌', '🌀', '⚡', '🥷', '🤖', '🐉', '🦹', '🏎️']
const totalStars = (p) => Object.values(p.stars).reduce((a, b) => a + b, 0)

export default function ProfileSelect({ profiles, fullState, onPick, onCreate, onUpdate, onDelete, onRestore, cloud }) {
  const [creating, setCreating] = useState(profiles.length === 0)
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [editing, setEditing] = useState(false)
  const [confirmId, setConfirmId] = useState(null) // two taps to delete (no browser confirm dialogs)
  const [backup, setBackup] = useState(false)
  const [editId, setEditId] = useState(null) // profile being edited

  // First run: if players arrive from the family cloud while the empty "new player" form is open, show them instead.
  const count = profiles.length
  const [prevCount, setPrevCount] = useState(count)
  if (count !== prevCount) {
    setPrevCount(count)
    if (prevCount === 0 && count > 0 && creating && !editId && !name.trim()) setCreating(false)
  }

  const create = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    if (editId) onUpdate(editId, name.trim().slice(0, 16), avatar)
    else onCreate(name.trim().slice(0, 16), avatar)
    setName('')
    setEditId(null)
    setCreating(false)
  }
  const startEdit = (p) => {
    setEditId(p.id)
    setName(p.name)
    setAvatar(p.avatar)
    setCreating(true)
  }
  const newPlayer = () => {
    setEditId(null)
    setName('')
    setAvatar(AVATARS[0])
    setCreating(true)
  }

  return (
    <div className="profiles">
      <motion.h1 className="logo" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        English <span>Quest</span>
      </motion.h1>
      <Mascot say={editId ? 'Escolha seu novo nome e avatar!' : creating ? 'Olá! Qual é o seu nome?' : 'Quem vai jogar hoje?'} size={80} />

      {!creating && (
        <div className="profile-list">
          {profiles.map((p, i) => (
            <motion.div key={p.id} className="profile-wrap" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1, type: 'spring' }}>
              <motion.button className="profile-card" whileHover={{ y: -8, rotate: -2 }} whileTap={{ scale: 0.92 }} onClick={() => !editing && onPick(p.id)}>
                <Avatar value={p.avatar} className="profile-avatar" />
                <span className="profile-name">{p.name}</span>
                <span className="profile-stars">★ {totalStars(p)}</span>
              </motion.button>
              <button className="profile-edit" onClick={() => startEdit(p)} aria-label={`Editar ${p.name}`} title="Editar nome e avatar">
                ✏️
              </button>
              {editing && (
                <button
                  className={`profile-del ${confirmId === p.id ? 'sure' : ''}`}
                  onClick={() => (confirmId === p.id ? (onDelete(p.id), setConfirmId(null)) : setConfirmId(p.id))}
                  aria-label={`Apagar ${p.name}`}
                >
                  {confirmId === p.id ? 'Apagar tudo?' : '🗑️'}
                </button>
              )}
            </motion.div>
          ))}
          {profiles.length < 4 && (
            <motion.button className="profile-card add" whileHover={{ y: -8 }} whileTap={{ scale: 0.92 }} onClick={newPlayer}>
              <span className="profile-avatar">➕</span>
              <span className="profile-name">Novo jogador</span>
            </motion.button>
          )}
        </div>
      )}
      {!creating && (
        <div className="row">
          {profiles.length > 0 && (
            <button className="link-btn" onClick={() => { setEditing(!editing); setConfirmId(null) }}>
              {editing ? 'Pronto' : 'Gerenciar jogadores'}
            </button>
          )}
          <button className="link-btn" onClick={() => setBackup(true)}>💾 Backup do progresso</button>
        </div>
      )}
      {!creating && cloud && <div className="cloud-row"><FamilyCloud cloud={cloud} /></div>}
      {!creating && <InstallButton />}
      <AnimatePresence>{backup && <Backup state={fullState} onRestore={onRestore} onClose={() => setBackup(false)} />}</AnimatePresence>

      {creating && profiles.length === 0 && cloud && (
        <div className="first-cloud">
          <span>Já joga em outro aparelho?</span>
          <FamilyCloud cloud={cloud} />
        </div>
      )}
      <AnimatePresence>
        {creating && (
          <motion.form className="create-form" onSubmit={create} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
            <div className="edit-preview"><Avatar value={avatar} className="edit-avatar" /> {name || '...'}</div>
            <input className="type-input" placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} maxLength={16} autoFocus />
            <div className="avatar-pick">
              {AVATARS.map((a) => (
                <motion.button type="button" key={a} className={`avatar-opt ${a === avatar ? 'on' : ''}`} whileTap={{ scale: 0.85 }} onClick={() => setAvatar(a)}>
                  {a}
                </motion.button>
              ))}
              <label className={`avatar-opt avatar-upload ${isImage(avatar) ? 'on' : ''}`} title="Usar uma imagem">
                {isImage(avatar) ? <Avatar value={avatar} /> : '📷'}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={async (e) => {
                    const f = e.target.files?.[0]
                    if (f) setAvatar(await imageToAvatar(f).catch(() => avatar))
                  }}
                />
              </label>
            </div>
            <small className="upload-tip">📷 = usar uma imagem do aparelho (por exemplo, o personagem favorito)</small>
            <div className="row">
              {profiles.length > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => { setCreating(false); setEditId(null) }}>
                  Voltar
                </button>
              )}
              <button className="btn btn-primary" disabled={!name.trim()}>
                {editId ? 'Salvar ✓' : 'Começar! 🚀'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

// Copy the progress as a code, or paste a code to bring progress from another device.
function Backup({ state, onRestore, onClose }) {
  const code = exportCode(state)
  const [paste, setPaste] = useState('')
  const [msg, setMsg] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setMsg('Código copiado! Guarde num lugar seguro (por exemplo, numa mensagem para você mesmo).')
    } catch {
      setMsg('Não deu para copiar sozinho: selecione o texto acima e copie.')
    }
  }
  const restore = () => {
    try {
      onRestore(importCode(paste))
      onClose()
    } catch {
      setMsg('Esse código não funcionou. Confira se colou ele inteiro.')
    }
  }
  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>💾 Backup do progresso</h2>
          <button className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        <p className="modal-sub">Este código guarda os jogadores, estrelas, medalhas e quebra-cabeças deste aparelho.</p>
        <textarea className="backup" readOnly value={code} onFocus={(e) => e.target.select()} />
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn btn-primary" onClick={copy}>Copiar código</button>
        </div>
        <p className="modal-sub" style={{ marginTop: 18 }}>Para trazer o progresso de outro aparelho, cole o código aqui. Isso substitui o progresso deste aparelho.</p>
        <textarea id="backup-paste" className="backup" value={paste} onChange={(e) => setPaste(e.target.value)} placeholder="EQ1:..." />
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn btn-ghost dark-ghost" disabled={!paste.trim()} onClick={restore}>Restaurar</button>
        </div>
        {msg && <p className="backup-msg">{msg}</p>}
      </motion.div>
    </motion.div>
  )
}

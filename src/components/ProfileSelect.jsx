import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import Avatar from './Avatar'
import { isLook } from '../lib/avatarLook'
import { hasPhoto } from '../photo/photoFlag'
import { deletePhoto, savePhoto } from '../photo/photoStore'
import AvatarBuilder from './AvatarBuilder'
import InstallButton from './InstallButton'
import FamilyCloud from './FamilyCloud'
import { makeCred, checkCred, PASSWORD_MIN } from '../lib/password'

// the camera and face finder load only when a kid opens "Minha foto"
const PhotoStudio = lazy(() => import('../photo/PhotoStudio'))

const AVATARS = ['🦊', '🐯', '🐼', '🦄', '🐲', '🐨', '🦖', '🐙', '🦈', '🐧', '🦁', '🐸', '🐵', '🦉', '🐱', '🐶', '🦋', '🐢', '🚀', '⚽', '🎮', '🦸', '🧙', '👸',
  // themed: speedy hedgehog, spider hero, pirate, friendly monsters, ogre, spinning battle
  '🦔', '🕷️', '🕸️', '🏴‍☠️', '👒', '👾', '👹', '👻', '🧌', '🌀', '⚡', '🥷', '🤖', '🐉', '🦹', '🏎️']
const totalStars = (p) => Object.values(p.stars).reduce((a, b) => a + b, 0)

export default function ProfileSelect({ profiles, onPick, onCreate, onUpdate, onSetCred, onParents, cloud }) {
  const [creating, setCreating] = useState(false) // create or edit form open
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [building, setBuilding] = useState(false) // "Monte seu avatar" open
  const [studio, setStudio] = useState(false) // "Minha foto" open
  const [photoRec, setPhotoRec] = useState(undefined) // new photo to save on this device (null = remove, undefined = no change)
  const [pass, setPass] = useState('')
  const [pass2, setPass2] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState('players') // players | settings (bottom bar)
  const [editId, setEditId] = useState(null) // profile being edited
  const [login, setLogin] = useState(null) // { profile, then: 'play' | 'edit' }

  const editing = profiles.find((p) => p.id === editId)
  const taken = (n) => profiles.some((p) => p.id !== editId && p.name.trim().toLowerCase() === n.trim().toLowerCase())

  const reset = () => {
    setName('')
    setAvatar(AVATARS[0])
    setPass('')
    setPass2('')
    setShow(false)
    setErr('')
    setEditId(null)
    setPhotoRec(undefined)
  }
  const close = () => {
    reset()
    setCreating(false)
  }
  const submit = async (e) => {
    e.preventDefault()
    const n = name.trim().slice(0, 16)
    if (!n) return
    if (taken(n)) return setErr(`Já existe um jogador chamado ${n}. Escolha outro nome.`)
    // New players need a password; when editing, the password fields are optional ("Trocar senha").
    const wantsPass = !editId || pass || pass2
    if (wantsPass) {
      if (pass.length < PASSWORD_MIN) return setErr(`A senha precisa ter pelo menos ${PASSWORD_MIN} letras ou números.`)
      if (pass !== pass2) return setErr('As duas senhas estão diferentes. Digite de novo.')
    }
    setBusy(true)
    const cred = wantsPass ? await makeCred(pass) : null
    setBusy(false)
    // the photo is saved only on this device, never in the synced profile
    const photo = hasPhoto(avatar) ? photoRec : undefined // a photo taken, then an emoji chosen: not kept
    if (editId && photo) await savePhoto(editId, photo)
    if (editId && photoRec === null) await deletePhoto(editId)
    if (editId) onUpdate(editId, n, avatar, cred)
    else onCreate(n, avatar, cred, photo ?? null)
    close()
  }
  const openEdit = (p) => {
    reset()
    setEditId(p.id)
    setName(p.name)
    setAvatar(p.avatar)
    setCreating(true)
  }
  const newPlayer = () => {
    reset()
    setCreating(true)
  }

  return (
    <div className="profiles">
      <motion.h1 className="logo" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        English <span>Quest</span>
      </motion.h1>
      {cloud?.familyInfo?.name && <div className="family-badge">{cloud.familyInfo.emoji ?? '🏠'} {cloud.familyInfo.name}</div>}
      {cloud?.invited && !cloud.on && (
        <div className="invite-banner">
          <b>💌 Você recebeu um convite para entrar na família!</b>
          <span>Entre com o seu Google para aceitar.</span>
          <button className="btn btn-primary" onClick={() => cloud.signIn()}>Entrar com Google</button>
        </div>
      )}
      {cloud?.inviteMsg && (
        <div className={`invite-banner ${cloud.inviteMsg}`} role="status">
          <b>{cloud.inviteMsg === 'joined' ? '🎉 Pronto! Você entrou na família.' : '😕 Esse convite não vale mais. Peça um novo.'}</b>
          <button className="link-btn" onClick={cloud.clearInviteMsg}>Fechar</button>
        </div>
      )}
      <Mascot
        say={!creating && tab === 'settings' ? 'Ajustes do jogo' : editId ? 'Escolha seu novo nome e avatar!' : creating ? 'Olá! Qual é o seu nome?' : profiles.length ? 'Quem vai jogar hoje?' : 'Vamos criar o primeiro jogador?'}
        size={80}
      />

      {!creating && tab === 'players' && profiles.length === 0 && cloud && (
        <div className="first-cloud">
          <span>Já joga em outro aparelho?</span>
          <FamilyCloud cloud={cloud} />
        </div>
      )}

      {!creating && tab === 'players' && (
        <div className="profile-list">
          {profiles.map((p, i) => (
            <motion.div key={p.id} className="profile-wrap" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1, type: 'spring' }}>
              <motion.button className="profile-card" whileHover={{ y: -8, rotate: -2 }} whileTap={{ scale: 0.92 }} onClick={() => setLogin({ profile: p, then: 'play' })}>
                <Avatar value={p.avatar} profileId={p.id} className="profile-avatar" />
                <span className="profile-name">{p.name}</span>
                <span className="profile-stars">★ {totalStars(p)}</span>
              </motion.button>
              <button className="profile-edit" onClick={() => setLogin({ profile: p, then: 'edit' })} aria-label={`Editar ${p.name}`} title="Editar nome, avatar e senha">
                ✏️
              </button>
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
      {!creating && tab === 'settings' && (
        <motion.div className="home-settings" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <section>
            <h3>☁️ Nuvem da família</h3>
            <p>Guarda o progresso de todos na nuvem e leva para os outros aparelhos da família.</p>
            {cloud && <FamilyCloud cloud={cloud} />}
          </section>
          <section>
            <h3>📲 Aplicativo</h3>
            <p>Coloque o English Quest na tela inicial do celular ou do computador. Funciona até sem internet.</p>
            <InstallButton fallback={<span className="home-ok">✓ O app já está instalado neste aparelho.</span>} />
          </section>
          <section>
            <h3>👨‍👩‍👧 Área dos pais</h3>
            <p>Progresso das crianças, pontos, prêmios, senhas e responsáveis da família.</p>
            <button className="btn btn-primary" onClick={onParents}>Abrir Área dos pais</button>
          </section>
        </motion.div>
      )}
      {!creating && (
        <nav className="tabbar home-tabbar" aria-label="Menu">
          <button className={`tab ${tab === 'players' ? 'active' : ''}`} onClick={() => setTab('players')}>
            <span className="tab-ico">👥</span>
            <span className="tab-label">Jogadores</span>
          </button>
          <button className={`tab ${tab === 'settings' ? 'active' : ''}`} onClick={() => setTab('settings')}>
            <span className="tab-ico">⚙️</span>
            <span className="tab-label">Ajustes</span>
            {cloud && !cloud.on && <span className="tab-badge" title="Nuvem desligada">!</span>}
          </button>
          <button className="tab" onClick={onParents}>
            <span className="tab-ico">👨‍👩‍👧</span>
            <span className="tab-label">Pais</span>
          </button>
        </nav>
      )}
      <AnimatePresence>
        {login && (
          <Login
            key={login.profile.id}
            profile={login.profile}
            onClose={() => setLogin(null)}
            onSetCred={onSetCred}
            onOk={() => {
              const { profile, then } = login
              setLogin(null)
              if (then === 'edit') openEdit(profile)
              else onPick(profile.id)
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {creating && (
          <motion.form className="create-form" onSubmit={submit} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
            <button type="button" className="form-back" onClick={close}>← Voltar</button>
            <div className="edit-preview"><Avatar value={avatar} profileId={editId} photo={photoRec} className="edit-avatar" /> {name || '...'}</div>
            <input className="type-input" placeholder="Seu nome" value={name} onChange={(e) => { setName(e.target.value); setErr('') }} maxLength={16} autoFocus />

            <div className="pass-box">
              <b>{editing ? '🔑 Trocar senha (se quiser)' : '🔑 Sua senha'}</b>
              <div className="pass-field">
                <input className="type-input pass-input" type={show ? 'text' : 'password'} placeholder={editing ? 'Nova senha' : 'Senha'} value={pass} onChange={(e) => { setPass(e.target.value); setErr('') }} autoComplete="new-password" />
                <button type="button" className="pass-eye" onClick={() => setShow(!show)} aria-label={show ? 'Esconder senha' : 'Mostrar senha'}>{show ? '🙈' : '👁️'}</button>
              </div>
              <input className="type-input pass-input" type={show ? 'text' : 'password'} placeholder="Repita a senha" value={pass2} onChange={(e) => { setPass2(e.target.value); setErr('') }} autoComplete="new-password" />
              <small>Crie uma senha que só você sabe. Se esquecer, peça para o papai ou a mamãe.</small>
            </div>
            <div className="avatar-section">
              <b>🎨 Escolha seu avatar</b>
              <button type="button" className={`build-avatar-btn ${isLook(avatar) ? 'on' : ''}`} onClick={() => setBuilding(true)}>
                {isLook(avatar) ? <Avatar value={avatar} profileId={editId} photo={photoRec} className="build-avatar-mini" /> : <span>✨</span>}
                <b>Montar avatar</b>
                <small>cabelo, roupa, chapéu, bichinho…</small>
              </button>
              <div className="avatar-pick">
                <motion.button type="button" className={`avatar-opt avatar-upload ${hasPhoto(avatar) ? 'on' : ''}`} whileTap={{ scale: 0.85 }} title="Usar minha foto" aria-label="Usar minha foto" onClick={() => setStudio(true)}>
                  {hasPhoto(avatar) ? <Avatar value={avatar} profileId={editId} photo={photoRec} /> : '📷'}
                </motion.button>
                {AVATARS.map((a) => (
                  <motion.button type="button" key={a} className={`avatar-opt ${a === avatar ? 'on' : ''}`} whileTap={{ scale: 0.85 }} onClick={() => setAvatar(a)}>
                    {a}
                  </motion.button>
                ))}
              </div>
              <small className="upload-tip">📷 = usar a sua foto com chapéu, óculos e mais. A foto fica só neste aparelho.</small>
            </div>

            {err && <p className="pass-err" role="alert">{err}</p>}

            <div className="row">
              <button type="button" className="btn btn-ghost dark-ghost" onClick={close}>Voltar</button>
              <button className="btn btn-primary" disabled={!name.trim() || busy}>
                {busy ? '...' : editId ? 'Salvar ✓' : 'Começar! 🚀'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {building && <AvatarBuilder value={avatar} profile={editing} onClose={() => setBuilding(false)} onSave={(v) => { setAvatar(v); setBuilding(false) }} />}
      </AnimatePresence>
      {studio && (
        <Suspense fallback={null}>
          {/* saveNow false: the photo waits here and is saved on this device with "Salvar" / "Começar" */}
          <PhotoStudio
            profileId={photoRec === undefined ? editId : null}
            saveNow={false}
            look={isLook(avatar) ? avatar : 'av1:'}
            onClose={() => setStudio(false)}
            onDone={(next, rec) => {
              setAvatar(next)
              setPhotoRec(rec)
              setStudio(false)
            }}
          />
        </Suspense>
      )}
    </div>
  )
}

// Ask a player's password (or let them create one, for players made before passwords existed).
function Login({ profile, onOk, onClose, onSetCred }) {
  const isNew = !profile.cred
  const [pass, setPass] = useState('')
  const [pass2, setPass2] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [fails, setFails] = useState(0)
  const [wait, setWait] = useState(0) // seconds left after 5 wrong tries
  const [shake, setShake] = useState(0)

  useEffect(() => {
    if (!wait) return
    const t = setTimeout(() => setWait((w) => w - 1), 1000)
    return () => clearTimeout(t)
  }, [wait])

  const submit = async (e) => {
    e.preventDefault()
    if (busy || wait) return
    if (isNew) {
      if (pass.length < PASSWORD_MIN) return setErr(`A senha precisa ter pelo menos ${PASSWORD_MIN} letras ou números.`)
      if (pass !== pass2) return setErr('As duas senhas estão diferentes. Digite de novo.')
      setBusy(true)
      onSetCred(profile.id, await makeCred(pass))
      return onOk()
    }
    setBusy(true)
    const ok = await checkCred(profile.cred, pass)
    setBusy(false)
    if (ok) return onOk()
    const n = fails + 1
    setFails(n)
    setShake((x) => x + 1)
    setPass('')
    if (n >= 5) {
      setFails(0)
      setWait(30)
      setErr('Muitas tentativas. Espere um pouquinho.')
    } else setErr('Senha errada, tente de novo')
  }

  return (
    <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.form className="modal login-modal" onSubmit={submit} initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{isNew ? 'Crie sua senha' : 'Oi de novo!'}</h2>
          <button type="button" className="icon-btn dark" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        <div className="login-who">
          <Avatar value={profile.avatar} profileId={profile.id} className="login-avatar" />
          <b>{profile.name}</b>
        </div>
        {isNew && <p className="modal-sub">Agora cada jogador tem uma senha. Crie a sua para proteger seu progresso.</p>}
        <motion.div key={shake} animate={shake ? { x: [0, -12, 12, -8, 8, 0] } : {}} transition={{ duration: 0.4 }}>
          <div className="pass-field">
            <input
              id="login-pass"
              className="type-input pass-input"
              type={show ? 'text' : 'password'}
              placeholder={isNew ? 'Nova senha' : 'Sua senha'}
              value={pass}
              onChange={(e) => { setPass(e.target.value); setErr('') }}
              autoComplete={isNew ? 'new-password' : 'current-password'}
              autoFocus
              disabled={wait > 0}
            />
            <button type="button" className="pass-eye" onClick={() => setShow(!show)} aria-label={show ? 'Esconder senha' : 'Mostrar senha'}>{show ? '🙈' : '👁️'}</button>
          </div>
          {isNew && (
            <input id="login-pass2" className="type-input pass-input" type={show ? 'text' : 'password'} placeholder="Repita a senha" value={pass2} onChange={(e) => { setPass2(e.target.value); setErr('') }} autoComplete="new-password" />
          )}
        </motion.div>
        {isNew && <small className="pass-hint">Crie uma senha que só você sabe. Se esquecer, peça para o papai ou a mamãe.</small>}
        {err && <p className="pass-err" role="alert">{wait ? `${err} (${wait}s)` : err}</p>}
        <div className="row" style={{ marginTop: 12 }}>
          <button className="btn btn-primary" disabled={busy || wait > 0 || !pass}>{busy ? 'Conferindo…' : isNew ? 'Salvar e entrar' : 'Entrar'}</button>
        </div>
        {!isNew && <p className="modal-sub pass-hint">Esqueceu a senha? Peça para o papai ou a mamãe trocar na Área dos pais.</p>}
      </motion.form>
    </motion.div>
  )
}

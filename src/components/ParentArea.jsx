import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Avatar from './Avatar'
import { makeCred, checkCred, PASSWORD_MIN } from '../lib/password'
import { streak } from '../lib/storage'
import { WORLDS, INDEX } from '../data/worlds'
import './ParentArea.css'

// Parents' area: progress of every child, prizes they chose, passwords and the family account.
// Opens only for a signed-in family (Google) and after the parents' PIN.
const PIN_MIN = 4
const PIN_MAX = 8
const MAX_TRIES = 5
const WAIT_MS = 30000
const RESET_FLAG = 'eq.pinReset'

const fmtDay = (iso) => (iso ? new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '—')
const fmtWhen = (iso) => (iso ? new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : '—')
const sum = (o) => Object.values(o ?? {}).reduce((a, b) => a + b, 0)
const pinOk = (s) => new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(s)
const readFlag = () => {
  try {
    return sessionStorage.getItem(RESET_FLAG) === '1'
  } catch {
    return false
  }
}
const clearFlag = () => {
  try {
    sessionStorage.removeItem(RESET_FLAG)
  } catch {
    // private mode: nothing to clear
  }
}

export default function ParentArea({ state, setState, cloud, onClose }) {
  const hasPin = Boolean(state.settings.parentPin)
  const [unlocked, setUnlocked] = useState(false)
  const [resetting] = useState(() => readFlag())

  const savePin = async (pin) => {
    const parentPin = await makeCred(pin)
    setState((s) => ({ ...s, settings: { ...s.settings, parentPin } }))
    clearFlag()
    setUnlocked(true)
  }

  let body
  if (!cloud?.on) body = <SignIn cloud={cloud} />
  else if (unlocked) body = <Dashboard state={state} setState={setState} cloud={cloud} />
  else if (!hasPin || resetting)
    body = <NewPin title={resetting && hasPin ? 'Escolha um PIN novo' : 'Crie o PIN dos pais'} note="Só os pais devem saber. Ele protege esta área em todos os aparelhos da família." onSave={savePin} />
  else body = <AskPin cred={state.settings.parentPin} onOk={() => setUnlocked(true)} cloud={cloud} />

  return (
    <div className="parents">
      <div className="parents-top">
        <button className="icon-btn" onClick={onClose} aria-label="Fechar área dos pais">✕</button>
        <h1>👨‍👩‍👧 Área dos pais</h1>
      </div>
      {body}
    </div>
  )
}

function SignIn({ cloud }) {
  const [busy, setBusy] = useState(false)
  return (
    <div className="pa-card pa-center">
      <p>A área dos pais funciona com a conta da família. Entre com a conta Google dos pais para ver o progresso das crianças em todos os aparelhos.</p>
      <button
        className="btn btn-primary"
        disabled={busy || !navigator.onLine || !cloud?.signIn}
        onClick={async () => {
          setBusy(true)
          try {
            await cloud.signIn()
          } catch {
            setBusy(false)
          }
        }}
      >
        {navigator.onLine ? 'Entrar com Google' : 'Sem internet agora'}
      </button>
    </div>
  )
}

function PinInput({ value, onChange, label, autoFocus }) {
  return (
    <input
      className="type-input pa-pin"
      type="password"
      inputMode="numeric"
      autoComplete="off"
      aria-label={label}
      placeholder={label}
      maxLength={PIN_MAX}
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, ''))}
      autoFocus={autoFocus}
    />
  )
}

// Choose a PIN (typed twice). Also used to change it.
function NewPin({ title, note, onSave, onCancel }) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [busy, setBusy] = useState(false)
  const msg = a && !pinOk(a) ? `Use de ${PIN_MIN} a ${PIN_MAX} números.` : b && a !== b ? 'Os dois PINs estão diferentes.' : ''
  return (
    <form
      className="pa-card pa-center"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!pinOk(a) || a !== b) return
        setBusy(true)
        await onSave(a)
        setBusy(false)
      }}
    >
      <h2>🔒 {title}</h2>
      {note && <p className="pa-sub">{note}</p>}
      <PinInput value={a} onChange={setA} label="PIN" autoFocus />
      <PinInput value={b} onChange={setB} label="Repita o PIN" />
      {msg && <p className="pa-warn">{msg}</p>}
      <div className="row">
        {onCancel && <button type="button" className="btn btn-ghost pa-ghost" onClick={onCancel}>Cancelar</button>}
        <button className="btn btn-primary" disabled={busy || !pinOk(a) || a !== b}>Salvar PIN</button>
      </div>
    </form>
  )
}

function AskPin({ cred, onOk, cloud }) {
  const [pin, setPin] = useState('')
  const [tries, setTries] = useState(0)
  const [until, setUntil] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const waiting = until > now
  useEffect(() => {
    if (!waiting) return
    const t = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(t)
  }, [waiting])

  const submit = async (e) => {
    e.preventDefault()
    if (waiting || !pin) return
    setBusy(true)
    const ok = await checkCred(cred, pin)
    setBusy(false)
    if (ok) return onOk()
    const n = tries + 1
    setPin('')
    if (n >= MAX_TRIES) {
      setTries(0)
      setUntil(Date.now() + WAIT_MS)
      setNow(Date.now())
      setMsg('Muitas tentativas. Espere um pouco.')
    } else {
      setTries(n)
      setMsg(`PIN errado. Tentativas restantes: ${MAX_TRIES - n}.`)
    }
  }
  const forgot = async () => {
    try {
      sessionStorage.setItem(RESET_FLAG, '1')
    } catch {
      // private mode: the reset flag can't be kept
    }
    try {
      await cloud.signIn()
    } catch {
      setMsg('Não deu para abrir o Google agora. Tente de novo com internet.')
    }
  }
  return (
    <form className="pa-card pa-center" onSubmit={submit}>
      <h2>🔒 Digite o PIN dos pais</h2>
      <PinInput value={pin} onChange={setPin} label="PIN" autoFocus />
      {waiting && <p className="pa-warn">Tente de novo em {Math.ceil((until - now) / 1000)} s.</p>}
      {!waiting && msg && <p className="pa-warn">{msg}</p>}
      <button className="btn btn-primary" disabled={busy || waiting || !pin}>Entrar</button>
      <button type="button" className="pa-link" onClick={forgot}>Esqueci o PIN</button>
      <p className="pa-sub">Para criar um PIN novo, entre de novo com a conta Google dos pais.</p>
    </form>
  )
}

function Dashboard({ state, setState, cloud }) {
  const [open, setOpen] = useState(state.profiles[0]?.id ?? null)
  const [changingPin, setChangingPin] = useState(false)
  const kids = state.profiles
  const [month] = useState(() => new Date().toISOString().slice(0, 7))
  const monthPrizes = kids.flatMap((p) => (p.redeemed ?? []).filter((r) => r.date?.startsWith(month)))

  const editKid = (id, fn) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? fn(p) : p)) }))
  // Same as deleting a player on the players screen.
  const removeKid = (id) => setState((s) => ({ ...s, profiles: s.profiles.filter((p) => p.id !== id), activeId: s.activeId === id ? null : s.activeId }))

  return (
    <>
      <div className="pa-totals">
        <Stat icon="🧒" n={kids.length} label={kids.length === 1 ? 'jogador' : 'jogadores'} />
        <Stat icon="🪙" n={kids.reduce((n, p) => n + (p.points ?? 0), 0)} label="pontos para gastar" />
        <Stat icon="🎁" n={monthPrizes.length} label="prêmios este mês" />
      </div>

      <h2 className="pa-h">Crianças</h2>
      {kids.length === 0 && <div className="pa-card"><p>Nenhum jogador ainda. As crianças criam o próprio jogador na tela inicial.</p></div>}
      {kids.map((p) => (
        <Kid key={p.id} p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} onCred={(cred) => editKid(p.id, (x) => ({ ...x, cred }))} onRemove={() => removeKid(p.id)} />
      ))}

      <h2 className="pa-h">Família</h2>
      <Family cloud={cloud} />
      <div className="pa-card">
        <h3>🔒 PIN dos pais</h3>
        {changingPin ? (
          <NewPin
            title="Novo PIN"
            onCancel={() => setChangingPin(false)}
            onSave={async (pin) => {
              const parentPin = await makeCred(pin)
              setState((s) => ({ ...s, settings: { ...s.settings, parentPin } }))
              setChangingPin(false)
            }}
          />
        ) : (
          <button className="btn btn-light" onClick={() => setChangingPin(true)}>Trocar PIN dos pais</button>
        )}
      </div>
    </>
  )
}

function Stat({ icon, n, label }) {
  return (
    <div className="pa-stat">
      <span>{icon}</span>
      <b>{n}</b>
      <small>{label}</small>
    </div>
  )
}

function Kid({ p, open, onToggle, onCred, onRemove }) {
  const stars = sum(p.stars)
  const days = streak(p.days ?? [])
  const earned = p.pointsTotal ?? 0
  const spent = (p.redeemed ?? []).reduce((n, r) => n + (r.cost ?? 0), 0)
  const missed = Object.entries(p.mistakes ?? {})
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
  const prizes = [...(p.redeemed ?? [])].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
    <div className={`pa-card pa-kid ${open ? 'open' : ''}`}>
      <button className="pa-kid-head" onClick={onToggle} aria-expanded={open}>
        <Avatar value={p.avatar} className="pa-avatar" />
        <div className="pa-kid-name">
          <b>{p.name}</b>
          <small>★ {stars} · 🔥 {days} {days === 1 ? 'dia' : 'dias'} · 🪙 {p.points ?? 0}</small>
        </div>
        <span className="pa-chev">{open ? '▲' : '▼'}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="pa-kid-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <div className="pa-grid">
              <Info label="Última vez que jogou" value={fmtWhen(p.lastPlayed)} />
              <Info label="Dias jogados" value={(p.days ?? []).length} />
              <Info label="Medalhas" value={(p.medals ?? []).length} />
              <Info label="Missões do dia" value={(p.missions ?? []).length} />
              <Info label="Pontos ganhos (total)" value={earned} />
              <Info label="Pontos gastos" value={spent} />
              <Info label="Pontos agora" value={p.points ?? 0} />
              <Info label="Senha" value={p.cred ? 'Criada ✓' : 'Ainda sem senha'} />
            </div>

            <h3>🗺️ Progresso nos lugares</h3>
            <div className="pa-worlds">
              {WORLDS.map((w) => {
                const done = w.levels.filter((l) => (p.stars?.[l.id] ?? 0) > 0).length
                const got = w.levels.reduce((n, l) => n + (p.stars?.[l.id] ?? 0), 0)
                return (
                  <div key={w.id} className="pa-world">
                    <span className="pa-world-emoji">{w.placeEmoji ?? w.emoji}</span>
                    <div>
                      <small>{w.place ?? w.subtitle}</small>
                      <div className="reward-bar"><span style={{ width: `${(done / w.levels.length) * 100}%` }} /></div>
                    </div>
                    <small className="pa-world-n">{done}/{w.levels.length} · ★{got}</small>
                  </div>
                )
              })}
            </div>

            <h3>🎁 Prêmios escolhidos</h3>
            {prizes.length ? (
              <ul className="pa-list">
                {prizes.map((r) => (
                  <li key={r.uid ?? `${r.id}@${r.date}`}>
                    <span>{r.emoji} {r.name}</span>
                    <small>{fmtDay(r.date)} · {r.cost} pts</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pa-sub">Nenhum prêmio trocado ainda.</p>
            )}

            <h3>💪 Palavras que mais erra</h3>
            {missed.length ? (
              <ul className="pa-list">
                {missed.map(([k, n]) => (
                  <li key={k}>
                    <span>{k}{INDEX[k]?.item?.pt ? <em> · {INDEX[k].item.pt}</em> : null}</span>
                    <small>{n}×</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pa-sub">Nada para treinar agora. 🎉</p>
            )}

            <KidActions p={p} onCred={onCred} onRemove={onRemove} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Info({ label, value }) {
  return (
    <div className="pa-info">
      <small>{label}</small>
      <b>{value}</b>
    </div>
  )
}

function KidActions({ p, onCred, onRemove }) {
  const [mode, setMode] = useState(null) // null | 'pw' | 'del'
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const min = PASSWORD_MIN
  const ok = a.length >= min && a === b
  const save = async (e) => {
    e.preventDefault()
    if (!ok) return
    setBusy(true)
    onCred(await makeCred(a))
    setBusy(false)
    setA('')
    setB('')
    setMode(null)
    setDone(true)
  }
  if (mode === 'pw')
    return (
      <form className="pa-actions-form" onSubmit={save}>
        <h3>🔑 Nova senha de {p.name}</h3>
        <input className="type-input" type="password" autoComplete="new-password" placeholder="Nova senha" value={a} onChange={(e) => setA(e.target.value)} autoFocus />
        <input className="type-input" type="password" autoComplete="new-password" placeholder="Repita a senha" value={b} onChange={(e) => setB(e.target.value)} />
        {a && a.length < min && <p className="pa-warn">Use pelo menos {min} letras ou números.</p>}
        {b && a !== b && <p className="pa-warn">As duas senhas estão diferentes.</p>}
        <div className="row">
          <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setMode(null)}>Cancelar</button>
          <button className="btn btn-primary" disabled={busy || !ok}>Salvar senha</button>
        </div>
      </form>
    )
  return (
    <div className="pa-actions">
      {done && <p className="pa-ok">Senha trocada. Conte a nova senha para {p.name}.</p>}
      <button className="btn btn-light" onClick={() => { setDone(false); setMode('pw') }}>🔑 Trocar senha</button>
      <button className={`btn pa-del ${mode === 'del' ? 'sure' : ''}`} onClick={() => (mode === 'del' ? onRemove() : setMode('del'))}>
        {mode === 'del' ? `Apagar ${p.name} e todo o progresso?` : '🗑️ Apagar jogador'}
      </button>
      {mode === 'del' && <button className="pa-link dark" onClick={() => setMode(null)}>Não apagar</button>}
    </div>
  )
}

function Family({ cloud }) {
  const canList = typeof cloud.members === 'function'
  const canInvite = typeof cloud.createInvite === 'function'
  const [members, setMembers] = useState(null)
  const [invite, setInvite] = useState(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!canList) return
    let alive = true
    cloud
      .members()
      .then((m) => alive && setMembers(m))
      .catch(() => alive && setMembers('error'))
    return () => {
      alive = false
    }
  }, [canList, cloud])

  const makeInvite = async () => {
    setBusy(true)
    setMsg('')
    try {
      setInvite(await cloud.createInvite())
    } catch {
      setMsg(navigator.onLine ? 'Não deu para criar o convite agora. Tente de novo.' : 'Sem internet agora. Tente quando a conexão voltar.')
    }
    setBusy(false)
  }

  return (
    <div className="pa-card">
      <h3>☁️ Conta da família</h3>
      <p className="pa-sub">Entrou como <b>{cloud.email ?? '—'}</b></p>
      <h3>Responsáveis</h3>
      {!canList ? (
        <p className="pa-sub">Lista de responsáveis: em breve.</p>
      ) : members === null ? (
        <p className="pa-sub">Carregando…</p>
      ) : members === 'error' ? (
        <p className="pa-sub">Não deu para carregar agora (precisa de internet).</p>
      ) : (
        <ul className="pa-list">
          {members.map((m) => (
            <li key={m.email ?? m.joinedAt}>
              <span>{m.email ?? 'Responsável'}{m.isMe ? ' (você)' : ''}</span>
              <small>desde {fmtDay(m.joinedAt)}</small>
            </li>
          ))}
        </ul>
      )}
      {!canInvite ? (
        <p className="pa-sub">Convidar outro responsável: em breve.</p>
      ) : invite ? (
        <div className="pa-invite">
          <small>Código do convite</small>
          <b className="pa-code">{invite.code}</b>
          <small>Vale até {fmtWhen(invite.expiresAt)}. Use uma vez só.</small>
          <ol>
            <li>No aparelho do outro responsável, abra o English Quest.</li>
            <li>Toque em ☁️ Salvar na nuvem.</li>
            <li>Toque em Entrar com Google e use a conta dele ou dela.</li>
            <li>Digite este código para entrar na família.</li>
          </ol>
        </div>
      ) : (
        <button className="btn btn-primary" disabled={busy} onClick={makeInvite}>👥 Convidar outro responsável</button>
      )}
      {msg && <p className="pa-warn">{msg}</p>}
    </div>
  )
}

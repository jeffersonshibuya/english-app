import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ParentGate from './ParentGate'
import './FamilyCloud.css'

const LABEL = {
  off: 'Salvar na nuvem',
  waiting: 'Na nuvem · aguardando',
  syncing: 'Na nuvem · enviando…',
  ok: 'Na nuvem ✓',
  offline: 'Na nuvem · sem internet',
  error: 'Na nuvem · tentando de novo',
}

// Parents' area for the family account: sign in with Google on this device, or sign out.
export default function FamilyCloud({ cloud }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const when = cloud.lastSync ? new Date(cloud.lastSync).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : null
  return (
    <>
      <button className={`link-btn cloud-btn ${cloud.on ? 'on' : ''}`} onClick={() => setOpen(true)}>☁️ {LABEL[cloud.status] ?? LABEL.off}</button>
      <AnimatePresence>
        {open && (
          <ParentGate title="☁️ Conta da família" gate={false} onClose={() => setOpen(false)}>
            {cloud.on ? (
              <div className="cloud-box">
                <p>{cloud.familyInfo?.name && <>Família <b>{cloud.familyInfo.emoji} {cloud.familyInfo.name}</b>. </>}Este aparelho está ligado à conta <b>{cloud.email}</b>. O progresso de todos os jogadores vai para a nuvem e aparece nos outros aparelhos da família.</p>
                <p className="modal-sub">
                  {cloud.status === 'offline' ? 'Sem internet agora: o jogo continua e envia tudo quando a conexão voltar.' : cloud.pending ? `${cloud.pending} mudanças esperando para enviar.` : 'Tudo enviado.'}
                  {when && ` Última sincronização: ${when}.`}
                </p>
                <div className="row">
                  <button className="btn btn-primary" onClick={cloud.syncNow}>Sincronizar agora</button>
                  <button className="btn btn-ghost dark-ghost" onClick={async () => { setBusy(true); await cloud.signOut(); setBusy(false); setOpen(false) }} disabled={busy}>Sair da conta</button>
                </div>
                <p className="modal-sub">Sair não apaga nada deste aparelho; só para de sincronizar.</p>
                <JoinFamily cloud={cloud} />
              </div>
            ) : (
              <div className="cloud-box">
                <p>Entre com a conta Google dos pais para guardar o progresso na nuvem e jogar em outros aparelhos. As crianças não precisam de e-mail.</p>
                <p className="modal-sub">Dica: num aparelho novo, entre na conta antes de criar jogadores. Assim os jogadores que já existem aparecem sozinhos.</p>
                <div className="row">
                  <button className="btn btn-primary" disabled={busy || !navigator.onLine} onClick={async () => { setBusy(true); try { await cloud.signIn() } catch { setBusy(false) } }}>
                    {navigator.onLine ? 'Entrar com Google' : 'Sem internet agora'}
                  </button>
                </div>
              </div>
            )}
          </ParentGate>
        )}
      </AnimatePresence>
    </>
  )
}

// The second parent (for example the mother) joins the family with a code made in the parents' area.
function JoinFamily({ cloud }) {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState(null) // { ok, text }
  const clean = code.toUpperCase().replace(/[^0-9A-F]/g, '').slice(0, 8)
  const join = async () => {
    setBusy(true)
    setMsg(null)
    try {
      await cloud.joinFamily(clean)
      setMsg({ ok: true, text: 'Pronto! Este aparelho agora faz parte da família. Os jogadores vão aparecer em instantes.' })
      setCode('')
    } catch (e) {
      setMsg({
        ok: false,
        text: e.message === 'invalid' ? 'Esse código não funcionou. Confira as letras ou peça um código novo (ele vale 48 horas e só uma vez).' : 'Não deu para entrar agora. Confira a internet e tente de novo.',
      })
    }
    setBusy(false)
  }
  if (!open) return <button className="link-btn join-link" onClick={() => setOpen(true)}>Tem um código de convite? Entrar na família</button>
  return (
    <div className="join-family">
      <b>Entrar na família de outro responsável</b>
      <p className="modal-sub">Peça o código na Área dos pais do outro aparelho. De preferência, faça isso num aparelho que ainda não tem jogadores: os jogadores deste aparelho também vão para a família.</p>
      <div className="row">
        <input className="type-input join-code" value={clean} onChange={(e) => setCode(e.target.value)} placeholder="ABCD1234" maxLength={9} autoCapitalize="characters" autoComplete="off" spellCheck={false} aria-label="Código de convite" />
        <button className="btn btn-primary" disabled={busy || clean.length !== 8} onClick={join}>{busy ? 'Entrando…' : 'Entrar'}</button>
      </div>
      {msg && <p className={`join-msg ${msg.ok ? 'ok' : 'bad'}`}>{msg.text}</p>}
    </div>
  )
}

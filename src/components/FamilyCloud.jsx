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

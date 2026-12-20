import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Avatar from './Avatar'
import { deletePhoto } from '../photo/photoStore'
import { makeCred, checkCred, PASSWORD_MIN } from '../lib/password'
import { streak } from '../lib/storage'
import { LEVELS, INDEX, levelById } from '../data/levels/index.js'
import { wishList, decideWish } from '../lib/wishes'
import { askList, approveAsk, declineAsk } from '../lib/asks'
import { RewardEditor } from './Prizes'
import { DEFAULT_REWARDS, DEFAULT_FAMILY, RULES } from '../data/points'
import { levelUnlocked, levelReady, levelStars, lessonsOf, placesDone } from '../lib/levels'
import { weekReport } from '../lib/activity'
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
  // header blends into the page at the top and turns into a glass bar once the page scrolls
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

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
    <div className={`parents ${unlocked && cloud?.on ? 'with-tabs' : ''}`}>
      <header className={`parents-top ${scrolled ? 'scrolled' : ''}`}>
        <h1>👨‍👩‍👧 Área dos pais</h1>
        <button className="icon-btn" onClick={onClose} aria-label="Fechar área dos pais">✕</button>
      </header>
      {body}
    </div>
  )
}

function SignIn({ cloud }) {
  const [busy, setBusy] = useState(false)
  return (
    <div className="pa-card pa-center pa-lock">
      <span className="pa-lock-ico">☁️</span>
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
function NewPin({ title, note, onSave, onCancel, bare }) {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [busy, setBusy] = useState(false)
  const msg = a && !pinOk(a) ? `Use de ${PIN_MIN} a ${PIN_MAX} números.` : b && a !== b ? 'Os dois PINs estão diferentes.' : ''
  return (
    <form
      className={bare ? 'pa-pin-form' : 'pa-card pa-center pa-lock'}
      onSubmit={async (e) => {
        e.preventDefault()
        if (!pinOk(a) || a !== b) return
        setBusy(true)
        await onSave(a)
        setBusy(false)
      }}
    >
      {!bare && <h2>🔒 {title}</h2>}
      {note && <p className="pa-sub">{note}</p>}
      <PinInput value={a} onChange={setA} label="PIN" autoFocus />
      <PinInput value={b} onChange={setB} label="Repita o PIN" />
      {msg && <p className="pa-warn">{msg}</p>}
      <div className="pa-inline-btns">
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
    <form className="pa-card pa-center pa-lock" onSubmit={submit}>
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

const TABS = [
  { id: 'kids', icon: '👧', label: 'Crianças' },
  { id: 'wishes', icon: '🎁', label: 'Prêmios' },
  { id: 'family', icon: '👨‍👩‍👧', label: 'Família' },
  { id: 'settings', icon: '⚙️', label: 'Ajustes' },
]

function Dashboard({ state, setState, cloud }) {
  const [tab, setTab] = useState('kids')
  const [kidId, setKidId] = useState(null) // kid shown in detail
  const kids = state.profiles
  const kid = kids.find((p) => p.id === kidId)
  const family = state.settings.family ?? DEFAULT_FAMILY
  const famPts = kids.reduce((n, p) => n + Math.max(0, (p.pointsTotal ?? 0) - (family.base?.[p.id] ?? 0)), 0)
  const famDone = famPts >= family.cost
  const pendingAll = kids.reduce((n, p) => n + wishList(p).filter((w) => w.status === 'pending').length + askList(p).filter((a) => a.status === 'pending').length, 0) + (famDone ? 1 : 0)
  const saveFamily = (f) => setState((s) => ({ ...s, settings: { ...s.settings, family: f } }))
  const restartFamily = (f) => ({ ...f, base: Object.fromEntries(kids.map((p) => [p.id, p.pointsTotal ?? 0])) })

  const editKid = (id, fn) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? fn(p) : p)) }))
  // Same as deleting a player on the players screen.
  const removeKid = (id) => {
    setKidId(null)
    deletePhoto(id) // the photo on this device goes too
    setState((s) => ({ ...s, profiles: s.profiles.filter((p) => p.id !== id), activeId: s.activeId === id ? null : s.activeId }))
  }
  const go = (id) => {
    setTab(id)
    setKidId(null)
    window.scrollTo?.({ top: 0 })
  }

  return (
    <>
      <div className="pa-content">
        {tab === 'kids' &&
          (kid ? (
            <KidDetail p={kid} onBack={() => setKidId(null)} onCred={(cred) => editKid(kid.id, (x) => ({ ...x, cred }))} onRemove={() => removeKid(kid.id)} onLevel={(level) => editKid(kid.id, (x) => ({ ...x, level }))}
              onGive={(n) => editKid(kid.id, (x) => ({ ...x, points: (x.points ?? 0) + n, pointsTotal: (x.pointsTotal ?? 0) + n }))} />
          ) : (
            <KidsTab kids={kids} onOpen={(id) => { setKidId(id); window.scrollTo?.({ top: 0 }) }} />
          ))}
        {tab === 'wishes' && (
          <PrizesTab kids={kids} family={family} famPts={famPts} famDone={famDone} rewards={state.settings.rewards ?? DEFAULT_REWARDS}
            onApprove={(kidId, id) => editKid(kidId, (x) => approveAsk(x, id))}
            onApproveMany={(list) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => list.filter((a) => a.kid.id === p.id).reduce((x, a) => approveAsk(x, a.id), p)) }))}
            onDecline={(kidId, id, note) => editKid(kidId, (x) => declineAsk(x, id, note))}
            onDecide={(kidId, id, change) => editKid(kidId, (x) => decideWish(x, id, change))}
            onFamilyDone={() => saveFamily(restartFamily({ ...family, done: [...(family.done ?? []), { name: family.name, date: new Date().toISOString() }] }))}
            onSaveList={(l, f) => {
              setState((s) => ({ ...s, settings: { ...s.settings, rewards: l } }))
              const changed = f.name !== family.name || f.cost !== family.cost
              saveFamily(changed || !family.base ? restartFamily(f) : { ...family, ...f })
            }} />
        )}
        {tab === 'family' && <Family cloud={cloud} info={state.settings.familyInfo} onSaveInfo={(familyInfo) => setState((s) => ({ ...s, settings: { ...s.settings, familyInfo } }))} />}
        {tab === 'settings' && <Settings state={state} setState={setState} cloud={cloud} />}
      </div>
      <nav className="tabbar pa-tabbar" aria-label="Seções da área dos pais">
        {TABS.map((t) => (
          <motion.button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} whileTap={{ scale: 0.9 }} onClick={() => go(t.id)} aria-current={tab === t.id ? 'page' : undefined}>
            <span className="tab-ico">{t.icon}</span>
            <span className="tab-label">{t.label}</span>
            {t.id === 'wishes' && pendingAll > 0 && <span className="tab-badge">{pendingAll}</span>}
          </motion.button>
        ))}
      </nav>
    </>
  )
}

function Section({ title, children, note }) {
  return (
    <section className="pa-section">
      {title && <h2 className="pa-h">{title}</h2>}
      <div className="pa-group">{children}</div>
      {note && <p className="pa-note">{note}</p>}
    </section>
  )
}

// Settings-style row: icon, label, optional value, chevron.
function Row({ icon, label, value, onClick, danger, chevron = true, open }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag className={`pa-row ${danger ? 'danger' : ''} ${onClick ? 'tap' : ''}`} onClick={onClick} aria-expanded={onClick && open !== undefined ? open : undefined}>
      <span className="pa-row-ico">{icon}</span>
      <span className="pa-row-label">{label}</span>
      {value !== undefined && <span className="pa-row-value">{value}</span>}
      {onClick && chevron && <span className={`pa-row-chev ${open ? 'open' : ''}`}>›</span>}
    </Tag>
  )
}

function KidsTab({ kids, onOpen }) {
  const [month] = useState(() => new Date().toISOString().slice(0, 7))
  const monthPrizes = kids.flatMap((p) => (p.redeemed ?? []).filter((r) => r.date?.startsWith(month)))
  return (
    <>
      <div className="pa-totals">
        <Stat icon="🧒" n={kids.length} label={kids.length === 1 ? 'jogador' : 'jogadores'} />
        <Stat icon="🪙" n={kids.reduce((n, p) => n + (p.points ?? 0), 0)} label="pontos para gastar" />
        <Stat icon="🎁" n={monthPrizes.length} label="prêmios este mês" />
      </div>
      {kids.length > 0 && <FamilyWeek kids={kids} />}
      <Section title="Crianças" note="Toque em uma criança para ver os detalhes.">
        {kids.length === 0 && <p className="pa-empty">Nenhum jogador ainda. As crianças criam o próprio jogador na tela inicial.</p>}
        {kids.map((p) => {
          const days = streak(p.days ?? [])
          return (
            <button key={p.id} className="pa-row tap pa-kid-row" onClick={() => onOpen(p.id)}>
              <Avatar value={p.avatar} profileId={p.id} className="pa-avatar" />
              <span className="pa-kid-name">
                <b>{p.name}</b>
                <small>★ {sum(p.stars)} · 🔥 {days} {days === 1 ? 'dia' : 'dias'} · 🪙 {p.points ?? 0}</small>
              </span>
              <span className="pa-row-chev">›</span>
            </button>
          )
        })}
      </Section>
    </>
  )
}

function KidDetail({ p, onBack, onCred, onRemove, onLevel, onGive }) {
  const days = streak(p.days ?? [])
  const earned = p.pointsTotal ?? 0
  const spent = (p.redeemed ?? []).reduce((n, r) => n + (r.cost ?? 0), 0)
  const missed = Object.entries(p.mistakes ?? {})
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
  const prizes = [...(p.redeemed ?? [])].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
    <motion.div className="pa-detail" initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
      <button className="pa-back" onClick={onBack}>← Voltar</button>
      <div className="pa-hero">
        <Avatar value={p.avatar} profileId={p.id} className="pa-hero-avatar" />
        <div>
          <b>{p.name}</b>
          <small>★ {sum(p.stars)} · 🔥 {days} {days === 1 ? 'dia' : 'dias'} · 🪙 {p.points ?? 0}</small>
        </div>
      </div>

      <WeekReport p={p} />

      <Section title="📊 Resumo">
        <div className="pa-grid">
          <Info label="Última vez que jogou" value={fmtWhen(p.lastPlayed)} />
          <Info label="Dias jogados" value={(p.days ?? []).length} />
          <Info label="Medalhas" value={(p.medals ?? []).length} />
          <Info label="Missões do dia" value={(p.missions ?? []).length} />
          <Info label="Pontos ganhos" value={earned} />
          <Info label="Pontos gastos" value={spent} />
          <Info label="Pontos agora" value={p.points ?? 0} />
          <Info label="Senha" value={p.cred ? 'Criada ✓' : 'Sem senha'} />
        </div>
      </Section>

      <Section title="🧭 Níveis" note="O nível muda sozinho quando a criança passa na prova. Se ela já sabe o conteúdo, vocês podem colocá-la em outro nível aqui.">
        <div className="pa-worlds">
          {LEVELS.filter(levelReady).map((lv) => {
            const lessons = lessonsOf(lv).length
            const ex = p.exams?.[lv.id]
            const passed = (p.levelsPassed ?? []).includes(lv.id)
            const isCur = (p.level ?? 'L1') === lv.id
            return (
              <div key={lv.id} className="pa-world">
                <span className="pa-world-emoji">{levelUnlocked(p, lv) ? lv.badge : '🔒'}</span>
                <div>
                  <small>Nível {lv.order} · {lv.title} ({lv.cefr}){isCur ? ' · agora' : ''}</small>
                  <div className="reward-bar"><span style={{ width: `${(levelStars(p, lv) / (lessons * 3)) * 100}%` }} /></div>
                  <small className="pa-world-n">
                    {placesDone(p, lv)}/{lv.worlds.length} lugares · ★{levelStars(p, lv)}
                    {ex ? ` · prova: melhor ${Math.round(ex.best * 100)}% em ${ex.tries} ${ex.tries === 1 ? 'tentativa' : 'tentativas'}${passed ? ' ✓' : ''}` : ''}
                  </small>
                </div>
                {!isCur && <button className="btn btn-ghost pa-level-btn" onClick={() => onLevel(lv.id)}>Colocar aqui</button>}
              </div>
            )
          })}
        </div>
      </Section>

      <Section title={`🗺️ Lugares do Nível ${levelById(p.level).order}`}>
        <div className="pa-worlds">
          {levelById(p.level).worlds.map((w) => {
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
      </Section>

      <Section title="🎁 Prêmios escolhidos">
        {prizes.length ? (
          <More items={prizes} render={(r) => <Row key={r.uid ?? `${r.id}@${r.date}`} icon={r.emoji} label={r.name} value={`${fmtDay(r.date)} · ${r.cost} pts`} />} />
        ) : (
          <p className="pa-empty">Nenhum prêmio trocado ainda.</p>
        )}
      </Section>

      <Section title="💪 Palavras que mais erra">
        {missed.length ? (
          missed.map(([k, n]) => <Row key={k} icon="•" label={<>{k}{INDEX[k]?.item?.pt ? <em> · {INDEX[k].item.pt}</em> : null}</>} value={`${n}×`} />)
        ) : (
          <p className="pa-empty">Nada para treinar agora. 🎉</p>
        )}
      </Section>

      <KidActions p={p} onCred={onCred} onRemove={onRemove} onGive={onGive} />
    </motion.div>
  )
}

const WEEKDAY = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const mins = (n) => (n < 60 ? `${n} min` : `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, '0')}`)

function DayDots({ days }) {
  return (
    <span className="pa-dots" aria-label={`Jogou em ${days.filter((d) => d.played).length} de 7 dias`}>
      {days.map((d) => (
        <span key={d.day} className={`pa-dot ${d.played ? 'on' : ''}`} title={d.day.split('-').reverse().join('/')}>
          {WEEKDAY[new Date(`${d.day}T12:00:00`).getDay()]}
        </span>
      ))}
    </span>
  )
}

// Minutes this week for each child, and the family total.
function FamilyWeek({ kids }) {
  const reps = kids.map((p) => ({ p, r: weekReport(p) }))
  const total = reps.reduce((n, x) => n + x.r.minutes, 0)
  return (
    <Section title="📅 Esta semana" note="Últimos 7 dias, somando todos os aparelhos.">
      <Row icon="⏱️" label="Tempo de jogo da família" value={mins(total)} chevron={false} />
      {reps.map(({ p, r }) => (
        <div key={p.id} className="pa-row pa-week-kid">
          <Avatar value={p.avatar} profileId={p.id} className="pa-avatar small" />
          <span className="pa-row-label">{p.name}</span>
          <DayDots days={r.days} />
          <span className="pa-row-value">{mins(r.minutes)}</span>
        </div>
      ))}
    </Section>
  )
}

// The child's last 7 days: time, days, accuracy per skill, new words and one tip.
function WeekReport({ p }) {
  const r = weekReport(p)
  const diff = r.minutes - r.prevMinutes
  return (
    <Section title="📅 Semana" note="Últimos 7 dias, somando todos os aparelhos.">
      {r.empty ? (
        <p className="pa-empty">Ainda sem atividade nesta semana. O relatório aparece assim que {p.name} jogar.</p>
      ) : (
        <div className="pa-week">
          <div className="pa-week-top">
            <div>
              <b className="pa-week-min">{mins(r.minutes)}</b>
              <small>{r.prevMinutes || r.minutes ? (diff === 0 ? 'igual à semana passada' : `${diff > 0 ? '▲' : '▼'} ${mins(Math.abs(diff))} ${diff > 0 ? 'a mais' : 'a menos'} que na semana passada`) : ''}</small>
            </div>
            <DayDots days={r.days} />
          </div>
          <small className="pa-week-done">{r.done} {r.done === 1 ? 'fase ou jogo concluído' : 'fases e jogos concluídos'}</small>

          {r.skills.length > 0 && (
            <div className="pa-skills" role="list" aria-label="Acertos por habilidade">
              {r.skills.map((x) => (
                <div key={x.skill} className="pa-skill" role="listitem">
                  <span className="pa-skill-name">{x.icon} {x.label}</span>
                  <span className="pa-skill-bar"><span style={{ width: `${x.pct}%` }} className={x.pct >= 80 ? 'good' : x.pct < 60 ? 'low' : ''} /></span>
                  <span className="pa-skill-val">{x.pct}% <small>({x.ok}/{x.total})</small></span>
                </div>
              ))}
            </div>
          )}

          {(r.strongest || r.weakest) && (
            <div className="pa-tips">
              {r.strongest && <p>💪 Ponto forte: <b>{r.strongest.label}</b> ({r.strongest.pct}% de acertos)</p>}
              {r.weakest && r.weakest.skill !== r.strongest?.skill && <p>🎯 {r.weakest.tip}</p>}
            </div>
          )}

          <div className="pa-new-words">
            <small>🆕 Palavras novas ({r.words.length})</small>
            {r.words.length ? (
              <div className="pa-chips">{r.words.slice(0, 30).map((w) => <span key={w} title={INDEX[w]?.item?.pt ?? ''}>{w}</span>)}</div>
            ) : (
              <p className="pa-empty">Nenhuma palavra nova nesta semana.</p>
            )}
          </div>
        </div>
      )}
    </Section>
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

function KidActions({ p, onCred, onRemove, onGive }) {
  const [mode, setMode] = useState(null) // null | 'pw' | 'give' | 'del'
  const [gift, setGift] = useState('')
  const [given, setGiven] = useState(0)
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
  const toggle = (m) => {
    setDone(false)
    setMode(mode === m ? null : m)
  }
  return (
    <Section title="🛠️ Ações">
      <Row icon="🔑" label="Trocar senha" value={done ? 'Trocada ✓' : undefined} onClick={() => toggle('pw')} open={mode === 'pw'} />
      {mode === 'pw' && (
        <form className="pa-inline" onSubmit={save}>
          <input className="type-input" type="password" autoComplete="new-password" placeholder="Nova senha" value={a} onChange={(e) => setA(e.target.value)} autoFocus />
          <input className="type-input" type="password" autoComplete="new-password" placeholder="Repita a senha" value={b} onChange={(e) => setB(e.target.value)} />
          {a && a.length < min && <p className="pa-warn">Use pelo menos {min} letras ou números.</p>}
          {b && a !== b && <p className="pa-warn">As duas senhas estão diferentes.</p>}
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setMode(null)}>Cancelar</button>
            <button className="btn btn-primary" disabled={busy || !ok}>Salvar senha</button>
          </div>
        </form>
      )}
      {done && <p className="pa-inline pa-ok">Senha trocada. Conte a nova senha para {p.name}.</p>}
      {/* points for something done outside the game (a chore, a good grade): they count like any other points */}
      <Row icon="🪙" label="Dar pontos" value={given ? `+${given} ✓` : undefined} onClick={() => { setGiven(0); setMode(mode === 'give' ? null : 'give') }} open={mode === 'give'} />
      {mode === 'give' && (
        <form className="pa-inline" onSubmit={(e) => { e.preventDefault(); const n = Number(gift); if (n > 0) { onGive(n); setGiven(n); setGift(''); setMode(null) } }}>
          <div className="pa-inline-btns">
            {[10, 20, 50].map((n) => <button type="button" key={n} className="btn btn-ghost pa-ghost" onClick={() => setGift(String(n))}>+{n}</button>)}
          </div>
          <input className="type-input" inputMode="numeric" placeholder="Quantos pontos?" value={gift} onChange={(e) => setGift(e.target.value.replace(/\D/g, '').slice(0, 4))} />
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setMode(null)}>Cancelar</button>
            <button className="btn btn-primary" disabled={!(Number(gift) > 0)}>Dar {Number(gift) || ''} pontos</button>
          </div>
        </form>
      )}
      <Row icon="🗑️" label="Apagar jogador" danger onClick={() => toggle('del')} open={mode === 'del'} />
      {mode === 'del' && (
        <div className="pa-inline">
          <p className="pa-warn">Apagar {p.name} e todo o progresso? Isso não tem volta.</p>
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setMode(null)}>Cancelar</button>
            <button type="button" className="btn pa-del-btn" onClick={onRemove}>Apagar</button>
          </div>
        </div>
      )}
    </Section>
  )
}

const SYNC_LABEL = {
  off: 'Desligada',
  waiting: 'Aguardando',
  syncing: 'Enviando…',
  ok: 'Tudo enviado ✓',
  offline: 'Sem internet',
  error: 'Tentando de novo',
}

function Settings({ state, setState, cloud }) {
  const [changingPin, setChangingPin] = useState(false)
  const [saved, setSaved] = useState(false)
  const when = cloud.lastSync ? fmtWhen(cloud.lastSync) : '—'
  return (
    <>
      <Section title="🔒 Segurança">
        <Row icon="🔒" label="Trocar PIN dos pais" value={saved ? 'Trocado ✓' : undefined} onClick={() => { setSaved(false); setChangingPin(!changingPin) }} open={changingPin} />
        {changingPin && (
          <div className="pa-inline">
            <NewPin
              title="Novo PIN"
              bare
              onCancel={() => setChangingPin(false)}
              onSave={async (pin) => {
                const parentPin = await makeCred(pin)
                setState((s) => ({ ...s, settings: { ...s.settings, parentPin } }))
                setChangingPin(false)
                setSaved(true)
              }}
            />
          </div>
        )}
      </Section>

      <Section title="☁️ Sincronização" note="O jogo funciona sem internet e envia tudo quando a conexão volta.">
        <Row icon="☁️" label="Situação" value={SYNC_LABEL[cloud.status] ?? '—'} />
        <Row icon="🕒" label="Última sincronização" value={when} />
        {cloud.pending > 0 && <Row icon="📦" label="Mudanças esperando" value={cloud.pending} />}
        <div className="pa-inline">
          <button className="btn btn-primary" disabled={!cloud.syncNow || cloud.status === 'syncing'} onClick={() => cloud.syncNow?.()}>Sincronizar agora</button>
        </div>
      </Section>

      <Section title="ℹ️ Sobre">
        <p className="pa-empty">
          English Quest guarda só apelido, avatar e progresso das crianças. As senhas ficam embaralhadas (nunca o texto da senha). {state.profiles.length} {state.profiles.length === 1 ? 'jogador' : 'jogadores'} nesta família.
        </p>
      </Section>
    </>
  )
}

const FAMILY_EMOJIS = ['🏠', '🦁', '🐼', '🦊', '🐉', '🌟', '🚀', '🌈', '⚽', '🎮', '🌻', '🏖️', '🎸', '🍕']

// Why a Data API call failed, in words a parent can act on.
function apiHelp(e) {
  const status = Number(/: (\d{3})$/.exec(e?.message ?? '')?.[1])
  if (!navigator.onLine) return 'Sem internet agora. Tente quando a conexão voltar.'
  if (status === 404) return 'O banco ainda não tem as tabelas novas. Rode npm run db:migrate e, no Neon, em Data API, toque em "Refresh schema cache".'
  if (status === 401 || status === 403) return 'O banco recusou o acesso. Saia e entre de novo com o Google; se continuar, rode npm run db:migrate e atualize o cache da Data API no Neon.'
  return `Não deu para falar com o banco agora (${status || 'erro'}). Tente de novo.`
}

function FamilyIdentity({ info, onSave }) {
  const [name, setName] = useState(info?.name ?? '')
  const [emoji, setEmoji] = useState(info?.emoji ?? '🏠')
  const [saved, setSaved] = useState(false)
  const changed = name.trim() !== (info?.name ?? '') || emoji !== (info?.emoji ?? '🏠')
  return (
    <Section title="🏷️ Nossa família" note="Aparece na tela inicial e para quem entrar na família.">
      <div className="pa-inline pa-family-id">
        <div className="pa-family-badge"><span>{emoji}</span><b>{name.trim() || 'Nome da família'}</b></div>
        <input className="type-input" placeholder="Ex.: Família Shibuya" value={name} maxLength={30} onChange={(e) => { setName(e.target.value); setSaved(false) }} />
        <div className="pa-emoji-pick">
          {FAMILY_EMOJIS.map((x) => (
            <button type="button" key={x} className={x === emoji ? 'on' : ''} onClick={() => { setEmoji(x); setSaved(false) }} aria-label={`Símbolo ${x}`}>{x}</button>
          ))}
        </div>
        {saved ? <p className="pa-ok">Salvo ✓</p> : <button className="btn btn-primary" disabled={!name.trim() || !changed} onClick={() => { onSave({ name: name.trim(), emoji }); setSaved(true) }}>Salvar</button>}
      </div>
    </Section>
  )
}

function Family({ cloud, info, onSaveInfo }) {
  const canList = typeof cloud.members === 'function'
  const canInvite = typeof cloud.createInvite === 'function'
  const [members, setMembers] = useState(null)
  const [invite, setInvite] = useState(null)
  const [email, setEmail] = useState('')
  const [round, setRound] = useState(0) // bump to reload the invites list
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!canList) return
    let alive = true
    cloud
      .members()
      .then((m) => alive && setMembers(m))
      .catch((e) => alive && setMembers({ error: apiHelp(e) }))
    return () => {
      alive = false
    }
  }, [canList, cloud])

  const makeInvite = async () => {
    setBusy(true)
    setMsg('')
    try {
      setInvite(await cloud.createInvite(email.trim()))
      setEmail('')
      setRound((n) => n + 1)
    } catch (e) {
      setMsg(apiHelp(e))
    }
    setBusy(false)
  }

  return (
    <>
      <FamilyIdentity info={info} onSave={onSaveInfo} />
      <Section title="☁️ Conta">
        <Row icon="👤" label="Entrou como" value={cloud.email ?? '—'} />
      </Section>
      <Section title="👨‍👩‍👧 Responsáveis">
        {!canList ? (
          <p className="pa-empty">Lista de responsáveis: em breve.</p>
        ) : members === null ? (
          <p className="pa-empty">Carregando…</p>
        ) : members.error ? (
          <p className="pa-empty">{members.error}</p>
        ) : (
          members.map((m) => <Row key={m.email ?? m.joinedAt} icon={m.isMe ? '⭐' : '👤'} label={`${m.email ?? (m.isMe ? cloud.email : null) ?? 'Responsável'}${m.isMe ? ' (você)' : ''}`} value={`desde ${fmtDay(m.joinedAt)}`} />)
        )}
        <div className="pa-inline">
          {!canInvite ? (
            <p className="pa-sub">Convidar outro responsável: em breve.</p>
          ) : invite ? (
            <InviteSent invite={invite} familyName={info?.name} onNew={() => setInvite(null)} />
          ) : (
            <form className="pa-invite-form" onSubmit={(e) => { e.preventDefault(); makeInvite() }}>
              <label htmlFor="pa-invite-email">E-mail Google do outro responsável</label>
              <input id="pa-invite-email" className="type-input" type="email" inputMode="email" autoComplete="off" placeholder="nome@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button className="btn btn-primary" disabled={busy || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())}>{busy ? 'Criando…' : '💌 Convidar'}</button>
              <small className="pa-sub">Quando essa pessoa entrar com esse Google no English Quest, ela já entra na família. Você também recebe um link para mandar.</small>
            </form>
          )}
          {msg && <p className="pa-warn">{msg}</p>}
        </div>
      </Section>
      {typeof cloud.invites === 'function' && <InvitesList cloud={cloud} round={round} familyName={info?.name} />}
    </>
  )
}

// Invites already made: accepted, waiting or expired. One can be sent again while it is valid.
function InvitesList({ cloud, round, familyName }) {
  const [list, setList] = useState(null)
  const [open, setOpen] = useState(null) // code shown with the send buttons
  const [sure, setSure] = useState(null) // code waiting for "Cancelar convite" confirmation
  const [err, setErr] = useState('')
  const [reload, setReload] = useState(0)
  const remove = async (code) => {
    setErr('')
    try {
      await cloud.cancelInvite(code)
      setOpen(null)
      setSure(null)
      setReload((n) => n + 1)
    } catch (e) {
      setErr(apiHelp(e))
    }
  }
  useEffect(() => {
    let alive = true
    cloud
      .invites()
      .then((l) => alive && setList(l.filter((i) => i.email))) // old code-only invites are not shown
      .catch((e) => alive && setList({ error: apiHelp(e) }))
    return () => {
      alive = false
    }
  }, [cloud, round, reload])
  const status = (i) =>
    i.usedAt ? { icon: '✅', text: `Aceito em ${fmtDay(i.usedAt)}`, cls: 'ok' }
    : new Date(i.expiresAt) < new Date() ? { icon: '🚫', text: 'Venceu', cls: 'old' }
    : { icon: '⏳', text: `Esperando · até ${fmtDay(i.expiresAt).slice(0, 5)}`, cls: 'wait' }
  return (
    <Section title="💌 Convites enviados" note="O app não sabe se a mensagem chegou: ele mostra quando a pessoa abre o link e entra com o Google.">
      {list === null ? (
        <p className="pa-empty">Carregando…</p>
      ) : list.error ? (
        <p className="pa-empty">{list.error}</p>
      ) : !list.length ? (
        <p className="pa-empty">Nenhum convite ainda.</p>
      ) : (
        <More items={list} step={6} render={(i) => {
          const st = status(i)
          const canOpen = st.cls !== 'ok' // accepted invites are history
          const toggle = () => { setOpen(open === i.code ? null : i.code); setSure(null) }
          return (
            <div key={i.code} className={`pa-inv-item ${st.cls}`}>
              <Row icon={st.icon} label={i.email} value={st.text} onClick={canOpen && typeof cloud.cancelInvite === 'function' ? toggle : undefined} open={open === i.code} />
              {open === i.code && (
                <div className="pa-inline">
                  {st.cls === 'wait' && <InviteSent invite={i} familyName={familyName} onNew={toggle} newLabel="Fechar" />}
                  {sure === i.code ? (
                    <div className="pa-confirm">
                      <p>{st.cls === 'wait' ? `Cancelar o convite para ${i.email}? O link para de funcionar.` : 'Tirar este convite da lista?'}</p>
                      <div className="pa-inline-btns">
                        <button type="button" className="btn btn-ghost dark-ghost" onClick={() => setSure(null)}>Voltar</button>
                        <button type="button" className="btn pa-del-btn" onClick={() => remove(i.code)}>{st.cls === 'wait' ? 'Cancelar convite' : 'Remover'}</button>
                      </div>
                    </div>
                  ) : (
                    <button type="button" className="link-btn pa-cancel-link" onClick={() => setSure(i.code)}>🗑️ {st.cls === 'wait' ? 'Cancelar convite (e-mail errado?)' : 'Remover da lista'}</button>
                  )}
                  {err && <p className="pa-warn">{err}</p>}
                </div>
              )}
            </div>
          )
        }} />
      )}
    </Section>
  )
}

// The invite is ready: send the link by e-mail, share it (WhatsApp etc.) or copy it.
function InviteSent({ invite, familyName, onNew, newLabel = 'Convidar outra pessoa' }) {
  const [copied, setCopied] = useState(false)
  const link = `${location.origin}${location.pathname}?convite=${invite.code}`
  const who = familyName ? `da ${familyName}` : 'da nossa família'
  const text = `Oi! Entre na conta ${who} no English Quest para acompanhar as crianças. Abra o link e entre com o seu Google: ${link}`
  const mail = `mailto:${invite.email ?? ''}?subject=${encodeURIComponent('Convite para o English Quest')}&body=${encodeURIComponent(text)}`
  const share = async () => {
    try {
      await navigator.share({ title: 'Convite para o English Quest', text, url: link })
    } catch {
      // closed the share sheet: nothing to do
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className="pa-invite">
      <b>💌 Convite pronto!</b>
      {invite.email ? (
        <p>Quando <b>{invite.email}</b> entrar com o Google no English Quest, já entra na família. Vale até {fmtWhen(invite.expiresAt)}.</p>
      ) : (
        <p>Mande o link para o outro responsável. Vale até {fmtWhen(invite.expiresAt)}.</p>
      )}
      <div className="pa-invite-actions">
        <a className="btn btn-primary pa-whats" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
        <a className="btn btn-light" href={mail}>✉️ E-mail</a>
        {typeof navigator.share === 'function' && <button type="button" className="btn btn-light" onClick={share}>📤 Compartilhar</button>}
        <button type="button" className="btn btn-light" onClick={copy}>{copied ? '✓ Link copiado' : '📋 Copiar link'}</button>
      </div>
      <button type="button" className="link-btn pa-link" onClick={onNew}>{newLabel}</button>
    </div>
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


function WishCard({ w, onDecide }) {
  const [cost, setCost] = useState('')
  const [note, setNote] = useState('')
  const [no, setNo] = useState(false)
  return (
    <div className="pa-wish">
      <div className="pa-wish-top">
        <span className="pa-wish-emoji">{w.emoji}</span>
        <div>
          <b>{w.name}</b>
          <small>{w.kid.name} pediu em {new Date(w.at).toLocaleDateString('pt-BR')}{w.why ? ` · “${w.why}”` : ''}</small>
        </div>
      </div>
      {!no ? (
        <form className="pa-inline" onSubmit={(e) => { e.preventDefault(); const n = Number(cost); if (n > 0) onDecide({ status: 'approved', cost: n }) }}>
          <div className="pa-inline-btns">
            {[150, 300, 600, 1200].map((n) => <button type="button" key={n} className="btn btn-ghost pa-ghost" onClick={() => setCost(String(n))}>{n}</button>)}
          </div>
          <input className="type-input" inputMode="numeric" placeholder="Quantos pontos vale?" value={cost} onChange={(e) => setCost(e.target.value.replace(/\D/g, '').slice(0, 5))} />
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setNo(true)}>Recusar</button>
            <button className="btn btn-primary" disabled={!(Number(cost) > 0)}>Aprovar{Number(cost) > 0 ? ` por ${cost} pontos` : ''}</button>
          </div>
        </form>
      ) : (
        <form className="pa-inline" onSubmit={(e) => { e.preventDefault(); onDecide({ status: 'declined', note: note.trim() }) }}>
          <input className="type-input" maxLength={60} placeholder="Por quê? (a criança vai ver, opcional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setNo(false)}>Voltar</button>
            <button className="btn btn-primary">Recusar pedido</button>
          </div>
        </form>
      )}
    </div>
  )
}


function AskItem({ a, onApprove, onDecline }) {
  const [no, setNo] = useState(false)
  const [note, setNote] = useState('')
  const short = a.kind === 'trade' && (a.kid.points ?? 0) < a.cost
  return (
    <div className="pa-wish">
      <div className="pa-wish-top">
        <span className="pa-wish-emoji">{a.emoji}</span>
        <div>
          <b>{a.kind === 'home' ? `Missão em casa: ${a.name}` : `Trocar por: ${a.name}`}</b>
          <small>{a.kid.name} · {new Date(a.at).toLocaleDateString('pt-BR')} · {a.kind === 'home' ? `vale ${RULES.home} pontos` : `${a.cost} pontos (tem ${a.kid.points ?? 0})`}</small>
        </div>
      </div>
      {short && <p className="pa-warn">Pontos insuficientes para esta troca agora.</p>}
      {!no ? (
        <div className="pa-inline-btns">
          <button className="btn btn-ghost pa-ghost" onClick={() => setNo(true)}>Recusar</button>
          <button className="btn btn-primary" disabled={short} onClick={onApprove}>{a.kind === 'home' ? `Confirmar (+${RULES.home})` : 'Confirmar troca'}</button>
        </div>
      ) : (
        <form className="pa-inline" onSubmit={(e) => { e.preventDefault(); onDecline(note) }}>
          <input className="type-input" maxLength={60} placeholder="Por quê? (a criança vai ver, opcional)" value={note} onChange={(e) => setNote(e.target.value)} />
          <div className="pa-inline-btns">
            <button type="button" className="btn btn-ghost pa-ghost" onClick={() => setNo(false)}>Voltar</button>
            <button className="btn btn-primary">Recusar</button>
          </div>
        </form>
      )}
    </div>
  )
}

// The family's prize list and family goal (was "Pais: editar prêmios" on the child's screen).
function PrizeList({ rewards, family, onSave }) {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  return (
    <Section title="🛍️ Lista de prêmios" note="Vale para todas as crianças. Os pedidos aprovados aparecem só para quem pediu.">
      <Row icon="✏️" label="Editar prêmios e meta da família" value={`${rewards.length} prêmios`} onClick={() => { setOpen(!open); setSaved(false) }} open={open} />
      {saved && !open && <p className="pa-empty">✓ Prêmios salvos.</p>}
      {open && (
        <div className="pa-editor">
          <RewardEditor rewards={rewards} family={family} onSave={(l, f) => { onSave(l, f); setOpen(false); setSaved(true) }} />
        </div>
      )}
    </Section>
  )
}

// Long lists: show the first few, then "Mostrar mais".
function More({ items, render, step = 8 }) {
  const [n, setN] = useState(step)
  const left = items.length - n
  return (
    <>
      {items.slice(0, n).map(render)}
      {left > 0 && <button type="button" className="pa-more" onClick={() => setN(n + step * 2)}>Mostrar mais ({left})</button>}
    </>
  )
}

// Segmented sub-sections of a tab, with counters.
function SubTabs({ items, value, onChange, label }) {
  return (
    <div className="pa-subtabs" role="tablist" aria-label={label}>
      {items.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={value === t.id} className={value === t.id ? 'on' : ''} onClick={() => onChange(t.id)}>
          <span className="pa-subtabs-ico" aria-hidden="true">{t.icon}{t.n > 0 && <span className="pa-subtabs-n">{t.n}</span>}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  )
}

function KidChips({ kids, value, onChange }) {
  if (kids.length < 2) return null
  return (
    <div className="pa-filter" role="radiogroup" aria-label="Filtrar por criança">
      {[{ id: null, name: 'Todas' }, ...kids].map((k) => (
        <button key={k.id ?? 'all'} type="button" role="radio" aria-checked={value === k.id} className={value === k.id ? 'on' : ''} onClick={() => onChange(k.id)}>
          {k.id && <Avatar value={k.avatar} profileId={k.id} className="pa-chip-avatar" />}{k.name}
        </button>
      ))}
    </div>
  )
}

const byNewest = (k) => (a, b) => ((a[k] ?? '') < (b[k] ?? '') ? 1 : -1)

// Área dos pais > Prêmios: one sub-section at a time, so long lists stay easy to read.
//   Confirmar: trades, home missions, family goal. Pedidos: prizes the children asked for.
//   Histórico: everything already answered. Lista: the family's prize list.
function PrizesTab({ kids, family, famPts, famDone, rewards, onApprove, onApproveMany, onDecline, onDecide, onFamilyDone, onSaveList }) {
  const asks = kids.flatMap((k) => askList(k).map((a) => ({ ...a, kid: k })))
  const wishes = kids.flatMap((k) => wishList(k).map((w) => ({ ...w, kid: k })))
  const toConfirm = asks.filter((a) => a.status === 'pending').sort(byNewest('at')).reverse() // oldest first
  const toPrice = wishes.filter((w) => w.status === 'pending').sort(byNewest('at')).reverse()
  const nConfirm = toConfirm.length + (famDone ? 1 : 0)
  const [sub, setSub] = useState(() => (nConfirm ? 'confirm' : toPrice.length ? 'wishes' : 'history'))
  const [kid, setKid] = useState(null)
  const [kind, setKind] = useState('all')
  const mine = (x) => !kid || x.kid.id === kid
  const go = (id) => { setSub(id); window.scrollTo?.({ top: 0 }) }

  const history = [
    ...asks.filter((a) => a.status !== 'pending').map((a) => ({ ...a, type: a.kind })),
    ...wishes.filter((w) => w.status !== 'pending').map((w) => ({ ...w, type: 'wish' })),
  ].filter(mine).filter((h) => kind === 'all' || h.type === kind).sort(byNewest('decidedAt'))
  const confirmList = toConfirm.filter(mine)
  const homes = confirmList.filter((a) => a.kind === 'home')

  return (
    <>
      <SubTabs label="Prêmios" value={sub} onChange={go} items={[
        { id: 'confirm', icon: '✅', label: 'Confirmar', n: nConfirm },
        { id: 'wishes', icon: '🌟', label: 'Pedidos', n: toPrice.length },
        { id: 'history', icon: '🕘', label: 'Histórico' },
        { id: 'list', icon: '🛍️', label: 'Lista' },
      ]} />
      {sub !== 'list' && <KidChips kids={kids} value={kid} onChange={setKid} />}

      {sub === 'confirm' && (
        <Section note="Trocas de prêmio e a Missão em casa (o botão Fiz! na Sala de jogos) chegam aqui, os mais antigos primeiro. Aprovar uma troca desconta os pontos; aprovar a Missão em casa dá os pontos.">
          {!confirmList.length && !famDone && <p className="pa-empty">Nada esperando confirmação. 🎉</p>}
          {famDone && !kid && (
            <div className="pa-wish">
              <div className="pa-wish-top">
                <span className="pa-wish-emoji">{family.emoji}</span>
                <div>
                  <b>Meta da família: {family.name}</b>
                  <small>As crianças juntaram {famPts} de {family.cost} pontos. Os pontos de cada uma não diminuem.</small>
                </div>
              </div>
              <div className="pa-inline-btns">
                <button className="btn btn-primary" onClick={onFamilyDone}>Confirmar e começar nova meta</button>
              </div>
            </div>
          )}
          {homes.length > 1 && (
            <div className="pa-bulk">
              <span>{homes.length} missões em casa esperando</span>
              <button type="button" className="btn btn-primary" onClick={() => onApproveMany(homes)}>Confirmar todas (+{homes.length * RULES.home})</button>
            </div>
          )}
          <More items={confirmList} step={6} render={(a) => <AskItem key={`${a.kid.id}-${a.id}`} a={a} onApprove={() => onApprove(a.kid.id, a.id)} onDecline={(note) => onDecline(a.kid.id, a.id, note)} />} />
        </Section>
      )}

      {sub === 'wishes' && (
        <Section note="Aprovado, o prêmio aparece só para quem pediu, com os pontos que vocês definirem. Dica: com estudo todo dia, uma criança junta uns 40 a 60 pontos por dia.">
          {!toPrice.filter(mine).length && <p className="pa-empty">Nenhum pedido de prêmio esperando.</p>}
          <More items={toPrice.filter(mine)} step={6} render={(w) => <WishCard key={`${w.kid.id}-${w.id}`} w={w} onDecide={(change) => onDecide(w.kid.id, w.id, change)} />} />
        </Section>
      )}

      {sub === 'history' && (
        <>
          <div className="pa-filter" role="radiogroup" aria-label="Tipo">
            {[['all', 'Tudo'], ['trade', '🎁 Trocas'], ['home', '🏠 Missões em casa'], ['wish', '🌟 Pedidos']].map(([id, label]) => (
              <button key={id} type="button" role="radio" aria-checked={kind === id} className={kind === id ? 'on' : ''} onClick={() => setKind(id)}>{label}</button>
            ))}
          </div>
          <Section>
            {!history.length && <p className="pa-empty">Nada por aqui ainda.</p>}
            <More key={`${kid}-${kind}`} items={history} step={10} render={(h) => (
              <Row key={`${h.kid.id}-${h.type}-${h.id}`} icon={h.emoji}
                label={<>{h.type === 'home' ? 'Missão em casa' : h.name} <em>· {h.kid.name}{h.decidedAt ? ` · ${fmtDay(h.decidedAt).slice(0, 5)}` : ''}</em></>}
                value={h.status === 'declined' ? 'Recusado'
                  : h.type === 'home' ? `+${RULES.home} pts`
                  : h.type === 'trade' ? `Trocado · ${h.cost} pts`
                  : h.status === 'done' ? `Trocado · ${h.cost} pts` : `Aprovado · ${h.cost} pts`} />
            )} />
          </Section>
        </>
      )}

      {sub === 'list' && <PrizeList rewards={rewards} family={family} onSave={onSaveList} />}
    </>
  )
}

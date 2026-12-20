import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import Mascot from './Mascot'
import { sfx } from '../lib/sfx'
import { MEDALS } from '../data/medals'
import './Levels.css'

const fmtDate = (d = new Date()) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

// After the level test. Passed: a ceremony with the certificate (download or share it).
// Not passed: the score, what to practice, and try again whenever the child wants.
export default function ExamEnd({ exam, profile, missed = [], newMedals = [], points = 0, pointsNote = '', onRetry, onJourney }) {
  const { level, score, right, total, passMark, pass, next } = exam
  const pct = Math.round(score * 100)
  useEffect(() => {
    if (!pass) return
    sfx.win()
    const end = Date.now() + 2500
    const frame = () => {
      confetti({ particleCount: 8, angle: 60, spread: 80, origin: { x: 0 } })
      confetti({ particleCount: 8, angle: 120, spread: 80, origin: { x: 1 } })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [pass])

  if (!pass) {
    const unique = [...new Set(missed)]
    return (
      <div className="results exam-end">
        <Mascot mood="sad" size={80} say="Quase! Treine um pouco e tente de novo." />
        <h1>Prova · {level.title}</h1>
        <div className="exam-score">
          <b>{pct}%</b>
          <span>{right} de {total} certas · para passar: {Math.round(passMark * 100)}%</span>
        </div>
        {unique.length > 0 && (
          <div className="to-review">
            <span>Vão para o Treino dos erros:</span>
            {unique.slice(0, 12).map((w) => <b key={w}>{w}</b>)}
          </div>
        )}
        <div className="results-actions">
          <button className="btn btn-ghost" onClick={onJourney}>Voltar à jornada</button>
          <button className="btn btn-primary" onClick={onRetry}>↻ Tentar de novo</button>
        </div>
      </div>
    )
  }

  const medals = MEDALS.filter((m) => newMedals.includes(m.id))
  return (
    <div className="results exam-end passed" style={{ '--lv': level.color }}>
      <motion.div className="levelup-badge" initial={{ scale: 0, rotate: -200 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 120 }}>
        {level.badge}
      </motion.div>
      <h1>Nível {level.order} completo!</h1>
      <p className="results-sub">{right} de {total} certas ({pct}%){next ? ` · O Nível ${next.order}, ${next.title}, está aberto!` : ''}</p>
      <Certificate name={profile.name} level={level} pct={pct} />
      <div className="levelup-rewards">
        {points > 0 && <span className="piece-reward points-reward"><span>🪙</span> +{points} pontos{pointsNote ? ` (${pointsNote})` : ''}</span>}
        {/* the level medal, plus how many others came with it (the medals screen lists them) */}
        {medals.filter((m) => m.id === `level-${level.id}`).map((m) => <span key={m.id} className="levelup-medal">{m.icon} Medalha {m.title}</span>)}
        {medals.length > 1 && <span className="levelup-medal">🏅 +{medals.length - 1} medalhas</span>}
      </div>
      <div className="results-actions">
        <button className="btn btn-primary" onClick={onJourney}>{next ? `▶ Ir para o Nível ${next.order}` : 'Voltar à jornada'}</button>
      </div>
    </div>
  )
}

// The certificate is an SVG, so it looks sharp and can be turned into a picture to save or send.
function Certificate({ name, level, pct }) {
  const ref = useRef(null)
  const [msg, setMsg] = useState('')
  const date = fmtDate()
  const toPng = () =>
    new Promise((resolve, reject) => {
      const svg = new XMLSerializer().serializeToString(ref.current)
      const img = new Image()
      img.onload = () => {
        const c = document.createElement('canvas')
        c.width = 1600
        c.height = 1130
        const ctx = c.getContext('2d')
        ctx.drawImage(img, 0, 0, c.width, c.height)
        c.toBlob((b) => (b ? resolve(b) : reject(new Error('png'))), 'image/png')
      }
      img.onerror = reject
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    })
  const file = `certificado-nivel-${level.order}-${name.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.png`
  const save = async () => {
    try {
      const blob = await toPng()
      const f = new File([blob], file, { type: 'image/png' })
      if (navigator.canShare?.({ files: [f] })) {
        await navigator.share({ files: [f], title: 'Certificado English Quest' })
        return
      }
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = file
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    } catch (e) {
      if (e?.name !== 'AbortError') setMsg('Não deu para salvar a imagem neste aparelho.')
    }
  }
  return (
    <div className="certificate">
      <svg ref={ref} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 565" role="img" aria-label={`Certificado do Nível ${level.order} para ${name}`}>
        <rect width="800" height="565" rx="28" fill="#fffaf0" />
        <rect x="18" y="18" width="764" height="529" rx="20" fill="none" stroke={level.color} strokeWidth="8" />
        <rect x="34" y="34" width="732" height="497" rx="14" fill="none" stroke={level.color} strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 6" />
        <text x="400" y="100" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontWeight="900" fontSize="22" fill="#5b3fd9" letterSpacing="6">ENGLISH QUEST</text>
        <text x="400" y="150" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontWeight="900" fontSize="40" fill="#2a1b5e">Certificado</text>
        <text x="400" y="200" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontSize="20" fill="#5a4a8a">Certificamos que</text>
        <text x="400" y="262" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontWeight="900" fontSize="50" fill={level.color}>{name}</text>
        <text x="400" y="312" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontSize="20" fill="#5a4a8a">completou o Nível {level.order} · {level.title} ({level.cefr})</text>
        <text x="400" y="342" textAnchor="middle" fontFamily="Nunito, Arial, sans-serif" fontSize="17" fill="#5a4a8a">{level.goal}</text>
        <text x="400" y="420" textAnchor="middle" fontSize="64">{level.badge}</text>
        <text x="110" y="490" fontFamily="Nunito, Arial, sans-serif" fontSize="16" fill="#5a4a8a">{date}</text>
        <text x="690" y="490" textAnchor="end" fontFamily="Nunito, Arial, sans-serif" fontWeight="900" fontSize="16" fill="#5a4a8a">Nota da prova: {pct}%</text>
      </svg>
      <button className="btn btn-ghost" onClick={save}>📥 Salvar ou enviar o certificado</button>
      {msg && <small className="hint">{msg}</small>}
    </div>
  )
}

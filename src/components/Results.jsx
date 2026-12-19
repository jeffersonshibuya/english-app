import { useEffect } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import Mascot from './Mascot'
import { sfx } from '../lib/sfx'
import { MEDALS } from '../data/medals'

export default function Results({ level, stars, errors, missed, newMedals = [], pieces = 0, points = 0, pointsNote = '', hasNext, onMap, onRetry, onNext }) {
  useEffect(() => {
    sfx.win()
    const end = Date.now() + 1200
    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0 } })
      confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1 } })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()
  }, [])

  const unique = [...new Set(missed)]
  return (
    <div className="results">
      <Mascot mood="happy" size={90} say={level.free ? 'Muito divertido! Bora de novo?' : level.mission ? 'Missão cumprida!' : level.practice ? 'Treino feito! Você está melhorando!' : stars === 3 ? 'Perfeito! Você é demais!' : 'Fase completa!'} />
      <h1>{level.title}</h1>
      {!level.practice && !level.free && (<div className="stars-big">
        {[1, 2, 3].map((n) => (
          <motion.span
            key={n}
            className={n <= stars ? 'star on' : 'star'}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3 + n * 0.25, type: 'spring' }}
          >
            ★
          </motion.span>
        ))}
      </div>)}
      <p className="results-sub">{errors === 0 ? 'Nenhum erro!' : `${errors} ${errors === 1 ? 'erro' : 'erros'}`}</p>
      {unique.length > 0 && (
        <div className="to-review">
          <span>Para treinar:</span>
          {unique.map((w) => (
            <b key={w}>{w}</b>
          ))}
        </div>
      )}
      {points > 0 && (
        <motion.div className="piece-reward points-reward" initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -6, 6, 0] }} transition={{ delay: 0.9, type: 'spring' }}>
          <span>🪙</span> +{points} pontos!{pointsNote && <small> {pointsNote}</small>}
        </motion.div>
      )}
      {points === 0 && pointsNote && <p className="results-sub small">{pointsNote}</p>}
      {pieces > 0 && (
        <motion.div className="piece-reward" initial={{ scale: 0 }} animate={{ scale: 1, rotate: [0, -6, 6, 0] }} transition={{ delay: 1, type: 'spring' }}>
          <span>🧩</span> {pieces === 1 ? 'Você ganhou 1 peça do quebra-cabeça!' : `Você ganhou ${pieces} peças do quebra-cabeça!`}
        </motion.div>
      )}
      {newMedals.length > 0 && (
        <div className="new-medals">
          {MEDALS.filter((m) => newMedals.includes(m.id)).map((m, i) => (
            <motion.div key={m.id} className="new-medal" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.2 + i * 0.3, type: 'spring' }}>
              <span>{m.icon}</span>
              <div>
                <small>Nova medalha!</small>
                <b>{m.title}</b>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <div className="results-actions">
        <button className="btn btn-ghost" onClick={onMap}>
          🗺️ Mapa
        </button>
        <button className="btn btn-ghost" onClick={onRetry}>
          🔁 Jogar de novo
        </button>
        {hasNext && (
          <motion.button className="btn btn-primary" whileTap={{ scale: 0.92 }} animate={{ scale: [1, 1.06, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} onClick={onNext}>
            Próxima fase ➜
          </motion.button>
        )}
      </div>
    </div>
  )
}

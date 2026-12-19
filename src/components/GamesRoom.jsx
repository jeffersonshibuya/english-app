import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ParentGate from './ParentGate'
import { RULES } from '../data/points'
import { canListen } from '../challenges/SayWord'

export const GAMES = [
  { kind: 'explore3d', icon: '🏠', title: 'Explorar em 3D', desc: 'Gire a casinha (quarto, cozinha, escola, hospital) e encontre os objetos da lista' },
  { kind: 'rush', icon: '⏱️', title: 'Corrida contra o tempo', desc: 'Arraste e toque rápido: 60 segundos!' },
  { kind: 'spellbee', icon: '🐝', title: 'Soletração', desc: 'Ouça, escreva e suba os degraus' },
  { kind: 'memory', icon: '🧠', title: 'Jogo da memória', desc: 'Ache os pares e veja como se escreve' },
  { kind: 'wordsearch', icon: '🔎', title: 'Caça-palavras', desc: 'Encontre as palavras escondidas' },
  { kind: 'crossword', icon: '✏️', title: 'Cruzadinha', desc: 'Escreva as palavras que se cruzam' },
  { kind: 'fix', icon: '🐞', title: 'Ache o erro', desc: 'Corrija a palavra escrita errado' },
  { kind: 'complete', icon: '🧩', title: 'Complete a palavra', desc: 'Coloque as letras que faltam' },
  { kind: 'phonics', icon: '🔤', title: 'Sons das letras', desc: 'sh, ch, th, ee, oo: ouça e complete' },
  { kind: 'say', icon: '🎤', title: 'Fale em inglês', desc: 'Fale a palavra no microfone', needsMic: true },
  { kind: 'dialogue', icon: '🎧', title: 'Diálogos para ouvir', desc: 'Ouça uma conversa e responda' },
  { kind: 'build', icon: '🧱', title: 'Montar frases', desc: 'Arraste as palavras e escolha o verbo certo' },
]

// Free play with the words of the chosen world.
export default function GamesRoom({ world, onPlay, onPuzzle, puzzleInfo, onBack, stories = [], storiesDone = [], onStory, home, homeDone, onHomeDone, tabs }) {
  const [gate, setGate] = useState(false)
  return (
    <div className="games-room">
      <div className="level-top">
        <button className="icon-btn" onClick={onBack} aria-label="Voltar ao mapa">✕</button>
        <h1 className="puzzle-title">🎮 Sala de jogos</h1>
      </div>
      {home && (
        <motion.div className={`home-mission ${homeDone ? 'done' : ''}`} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <span className="home-emoji">{home[0]}</span>
          <div>
            <small>🏠 Missão em casa de hoje · {RULES.home} pontos</small>
            <b>{home[1]}</b>
          </div>
          {homeDone ? <span className="home-ok">✅ Feita!</span> : <button className="btn btn-primary" onClick={() => setGate(true)}>Fiz!</button>}
        </motion.div>
      )}
      <AnimatePresence>
        {gate && (
          <ParentGate title="🏠 Missão em casa" onClose={() => setGate(false)}>
            <div className="gate">
              <p>A criança fez a missão de hoje?</p>
              <p className="modal-sub">{home[1]}</p>
              <button className="btn btn-primary" onClick={() => { onHomeDone(); setGate(false) }}>Sim, confirmar (+{RULES.home} pontos)</button>
            </div>
          </ParentGate>
        )}
      </AnimatePresence>
      <p className="hint">Jogos com as palavras de {world.placeEmoji} <b>{world.place}</b></p>
      <div className="games-grid">
        {GAMES.filter((g) => !g.needsMic || canListen()).map((g, i) => (
          <motion.button key={g.kind} className="game-card" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}
            whileHover={{ y: -6, rotate: -1 }} whileTap={{ scale: 0.94 }} onClick={() => onPlay(g)}>
            <span className="game-icon">{g.icon}</span>
            <b>{g.title}</b>
            <small>{g.desc}</small>
          </motion.button>
        ))}
        <motion.button className="game-card" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: GAMES.length * 0.06 }}
          whileHover={{ y: -6, rotate: -1 }} whileTap={{ scale: 0.94 }} onClick={onPuzzle}>
          <span className="game-icon">🖼️</span>
          <b>Quebra-cabeça</b>
          <small>Ganhe peças com estrelas e monte a figura ({puzzleInfo})</small>
        </motion.button>
      </div>
      <h2 className="games-sub">📖 Historinhas</h2>
      {stories.length === 0 && <p className="hint">Ganhe estrelas na fase 3 de cada lugar para abrir a historinha de lá.</p>}
      <div className="games-grid">
        {stories.map((st) => (
          <motion.button key={st.id} className="game-card" whileTap={{ scale: 0.94 }} whileHover={{ y: -6 }} onClick={() => onStory(st)}>
            <span className="game-icon">{st.emoji}</span>
            <b>{st.title}</b>
            <small>{st.pt}{storiesDone.includes(st.id) ? ' · ✓ feita' : ''}</small>
          </motion.button>
        ))}
      </div>
      {tabs}
    </div>
  )
}

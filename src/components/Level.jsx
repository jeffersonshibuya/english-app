import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ListenPick from '../challenges/ListenPick'
import SpellTiles from '../challenges/SpellTiles'
import SpellType from '../challenges/SpellType'
import VerbPick from '../challenges/VerbPick'
import SentenceBuild from '../challenges/SentenceBuild'
import GapPick from '../challenges/GapPick'
import Dictation from '../challenges/Dictation'
import CompleteWord from '../challenges/CompleteWord'
import FixWord from '../challenges/FixWord'
import MemoryGame from '../challenges/MemoryGame'
import WordSearch from '../challenges/WordSearch'
import Crossword from '../challenges/Crossword'
import Mascot from './Mascot'
import { pick, sample, shuffle } from '../lib/util'
import { INDEX, ALL_WORDS, WORLDS, gapFull } from '../data/worlds'

const PRAISE = ['Muito bem!', 'Incrível!', 'Mandou bem!', 'Perfeito!', 'Uhuul!', 'Great job!', 'Awesome!']
const TRY = ['Quase!', 'Tudo bem, vamos de novo depois!', 'Não desista!']

export const MINI = ['memory', 'wordsearch', 'crossword']
const single = (w) => /^[a-z]+$/i.test(w.en)
// Words for the multi-word games: single words, different pictures.
export function gameItems(pool, n, maxLen = 9) {
  const seen = new Set()
  const ok = shuffle(pool).filter((w) => single(w) && w.en.length >= 3 && w.en.length <= maxLen && !seen.has(w.emoji) && seen.add(w.emoji))
  return ok.slice(0, n)
}
export function miniQueue(kind, pool, i = 0) {
  const n = kind === 'memory' ? 6 : 5
  const max = kind === 'wordsearch' ? 8 : 9
  let items = gameItems(pool, n, max)
  if (items.length < 4) {
    const have = new Set(items.map((w) => w.emoji))
    items = [...items, ...gameItems(ALL_WORDS.filter((w) => !have.has(w.emoji)), n - items.length, max)]
  }
  return { kind, items, key: `${i}` }
}

const keyOf = (c) => MINI.includes(c.kind) ? 'game' : (c.kind === 'sentence' || c.kind === 'dictation' ? c.item.words.join(' ') : c.kind === 'gap' ? gapFull(c.item) : c.item.en)
const wordOptions = (item, pool) => shuffle([item, ...pick(pool.filter((w) => w.en !== item.en && w.emoji !== item.emoji), 3)])

function buildQueue(level) {
  const pool = shuffle(level.pool)
  const sentences = shuffle(level.sentences ?? [])
  const gaps = shuffle(level.gaps ?? [])
  let p = 0
  let s = 0
  let gi = 0
  return level.plan.map((kind, i) => {
    if (kind === 'sentence' || kind === 'dictation') return { kind, item: sentences[s++ % sentences.length], key: `${i}` }
    if (kind === 'gap') return { kind, item: gaps[gi++ % gaps.length], key: `${i}` }
    if (MINI.includes(kind)) return miniQueue(kind, [...level.pool, ...(level.review ?? [])], i)
    const fromReview = level.review && (i === 3 || i === 6)
    let item = fromReview ? sample(level.review) : pool[p++ % pool.length]
    // spelling tiles only work with single words
    if ((kind === 'tiles' || kind === 'complete' || kind === 'fix') && (!single(item) || item.en.length < 3)) kind = 'listen'
    if (kind === 'verb' && !item.anim) kind = 'listen'
    return { kind, item, options: wordOptions(item, [...level.pool, ...(level.review ?? [])]), key: `${i}` }
  })
}

// Practice round made from the words and sentences a child got wrong most often.
export function buildPractice(mistakes) {
  const keys = Object.entries(mistakes)
    .filter(([k, n]) => n > 0 && INDEX[k])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([k]) => k)
  return shuffle(keys).map((k, i) => {
    const { type, item } = INDEX[k]
    if (type === 'sentence') return { kind: i % 2 ? 'dictation' : 'sentence', item, key: `${i}` }
    if (type === 'gap') return { kind: 'gap', item, key: `${i}` }
    const kind = item.anim ? 'verb' : single(item) && item.en.length >= 3 ? ['listen', 'type', 'fix', 'complete'][i % 4] : i % 2 ? 'type' : 'listen'
    const pool = item.anim ? ALL_WORDS.filter((w) => w.anim) : ALL_WORDS
    return { kind, item, options: wordOptions(item, pool), key: `${i}` }
  })
}

// Daily mission: 7 mixed challenges from the levels the child has already played.
export function buildMission(profile) {
  let levels = WORLDS.flatMap((w) => w.levels).filter((l) => profile.stars[l.id])
  if (!levels.length) levels = [WORLDS[0].levels[0]]
  const words = levels.flatMap((l) => l.pool)
  const sentences = levels.flatMap((l) => l.sentences ?? [])
  const gaps = levels.flatMap((l) => l.gaps ?? [])
  const plan = ['listen', 'type', 'gap', 'sentence', 'listen', 'dictation', 'type']
  return plan.map((kind, i) => {
    if ((kind === 'sentence' || kind === 'dictation') && sentences.length) return { kind, item: sample(sentences), key: `${i}` }
    if (kind === 'gap' && gaps.length) return { kind, item: sample(gaps), key: `${i}` }
    const item = sample(words)
    const k = kind === 'type' || kind === 'listen' ? kind : 'listen'
    return { kind: k, item, options: wordOptions(item, words.length >= 4 ? words : ALL_WORDS), key: `${i}` }
  })
}

export default function Level({ level, initialQueue, onExit, onFinish }) {
  const [queue, setQueue] = useState(() => initialQueue ?? buildQueue(level))
  const [idx, setIdx] = useState(0)
  const [errors, setErrors] = useState(0)
  const [missed, setMissed] = useState([]) // keys answered wrong
  const [hits, setHits] = useState([]) // keys answered right
  const [feedback, setFeedback] = useState(null) // {ok, answer, text}
  const total = queue.length
  const current = queue[idx]

  const onResult = useCallback(
    (ok, answer) => {
      setFeedback({ ok, answer, text: ok ? sample(PRAISE) : sample(TRY) })
      const mini = MINI.includes(queue[idx].kind)
      if (mini) {
        setFeedback({ ok: true, mini: true, text: ok ? sample(PRAISE) : 'Jogo completo!' })
        if (!ok) setErrors((e) => e + 1)
        return
      }
      const key = keyOf(queue[idx])
      if (ok) setHits((h) => [...h, key])
      if (!ok) {
        setErrors((e) => e + 1)
        setMissed((m) => [...m, key])
        // try it again at the end (only once)
        setQueue((q) => (q[idx].retry ? q : [...q, { ...q[idx], retry: true, key: `${q[idx].key}r` }]))
      }
    },
    [idx, queue]
  )

  const next = useCallback(() => {
    setFeedback(null)
    if (idx + 1 >= queue.length) onFinish({ errors, missed, hits })
    else setIdx(idx + 1)
  }, [idx, queue.length, errors, missed, hits, onFinish])

  useEffect(() => {
    if (!feedback) return
    const onKey = (e) => e.key === 'Enter' && next()
    const t = setTimeout(() => window.addEventListener('keydown', onKey), 300)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [feedback, next])

  const Comp = useMemo(
    () => ({ listen: ListenPick, tiles: SpellTiles, type: SpellType, verb: VerbPick, sentence: SentenceBuild, gap: GapPick, dictation: Dictation, complete: CompleteWord, fix: FixWord, memory: MemoryGame, wordsearch: WordSearch, crossword: Crossword })[current.kind],
    [current.kind]
  )

  return (
    <div className="level">
      <div className="level-top">
        <button className="icon-btn" onClick={onExit} aria-label="Sair">
          ✕
        </button>
        <div className="progress">
          <motion.div className="progress-fill" animate={{ width: `${(idx / total) * 100}%` }} transition={{ type: 'spring', stiffness: 80 }} />
        </div>
        <span className="level-name">
          {level.icon} {level.title}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.key}
          className="challenge-wrap"
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        >
          {current.retry && <div className="retry-tag">🔁 Vamos tentar de novo</div>}
          <Comp item={current.item} items={current.items} options={current.options} onResult={onResult} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {feedback && (
          <motion.div
            className={`feedback ${feedback.ok ? 'ok' : 'bad'}`}
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            exit={{ y: 200 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          >
            <Mascot mood={feedback.ok ? 'happy' : 'sad'} size={48} />
            <div className="feedback-text">
              <strong>{feedback.text}</strong>
              {!feedback.ok && (
                <span>
                  Resposta: <b>{feedback.answer}</b>
                </span>
              )}
            </div>
            <motion.button className="btn btn-light" whileTap={{ scale: 0.92 }} onClick={next} autoFocus>
              Continuar ➜
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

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
import { StoryRead, StoryQuestion } from '../challenges/Story'
import Phonics from '../challenges/Phonics'
import SayWord from '../challenges/SayWord'
import { DialogueListen, DialogueQuestion } from '../challenges/Dialogue'
import { grammarRound } from '../lib/grammar'
import SpellingBee from '../challenges/SpellingBee'
import TimeRush from '../challenges/TimeRush'
import Mascot from './Mascot'
import Avatar from './Avatar'
import { isLook } from '../lib/avatarLook'
import { pick, sample, shuffle } from '../lib/util'
import { INDEX, ALL_WORDS, LEVELS, gapFull } from '../data/levels/index.js'
const WORLDS = LEVELS[0].worlds
import { dueKeys } from '../lib/srs'
import { speak } from '../lib/speech'

const PRAISE = ['Muito bem!', 'Incrível!', 'Mandou bem!', 'Perfeito!', 'Uhuul!', 'Great job!', 'Awesome!']
const TRY = ['Quase!', 'Tudo bem, vamos de novo depois!', 'Não desista!']

export const MINI = ['memory', 'wordsearch', 'crossword', 'spellbee', 'rush']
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

const keyOf = (c) => c.kind === 'dialogueq' ? `${c.item.dialogue.title}: ${c.item.q.q}` : c.kind === 'dialogue' ? c.item.id : c.kind === 'build' ? c.item.words.join(' ') + (c.item.end ?? '') : MINI.includes(c.kind) ? 'game' : c.kind === 'storyq' ? `${c.item.story.id}:${c.item.q.q}` : c.kind === 'storyread' ? c.item.id : (c.kind === 'sentence' || c.kind === 'dictation' ? c.item.words.join(' ') : c.kind === 'gap' ? gapFull(c.item) : c.item.en)
const wordOptions = (item, pool) => shuffle([item, ...pick(pool.filter((w) => w.en !== item.en && w.emoji !== item.emoji), 3)])

function buildQueue(level, mode = 'normal') {
  const pool = shuffle(level.pool)
  const sentences = shuffle(level.sentences ?? [])
  const gaps = shuffle(level.gaps ?? [])
  let p = 0
  let s = 0
  let gi = 0
  // easier or harder versions of the same challenges, by how the child is doing
  const plan = level.plan.map((k, i) => {
    if (mode === 'easy') return k === 'type' ? 'tiles' : k === 'dictation' ? 'sentence' : k
    if (mode === 'hard') return k === 'tiles' ? 'type' : k === 'sentence' && i % 2 ? 'dictation' : k === 'listen' && i % 3 === 2 ? 'type' : k
    return k
  })
  return plan.map((kind, i) => {
    if (kind === 'sentence' || kind === 'dictation') return { kind, item: sentences[s++ % sentences.length], key: `${i}` }
    if (kind === 'gap') return { kind, item: gaps[gi++ % gaps.length], key: `${i}` }
    if (MINI.includes(kind)) return miniQueue(kind, [...level.pool, ...(level.review ?? [])], i)
    const fromReview = level.review && (i === 3 || i === 6)
    let item = fromReview ? sample(level.review) : pool[p++ % pool.length]
    // spelling tiles only work with single words
    if ((kind === 'tiles' || kind === 'complete' || kind === 'fix') && (!single(item) || item.en.length < 3)) kind = 'listen'
    if (kind === 'type' && mode === 'hard' && !single(item)) kind = 'listen'
    if (kind === 'verb' && !item.anim) kind = 'listen'
    return { kind, item, options: wordOptions(item, [...level.pool, ...(level.review ?? [])]), key: `${i}` }
  })
}

// A story round: read it, then answer its questions.
export const storyQueue = (story) => [
  { kind: 'storyread', item: story, key: 'read' },
  ...story.questions.map((q, i) => ({ kind: 'storyq', item: { story, q }, options: shuffle(q.options), key: `q${i}` })),
]

const totalStars = (profile) => Object.values(profile?.stars ?? {}).reduce((a, b) => a + b, 0)
// One challenge for a known word, sentence or grammar item (practice and reviews).
function challengeFor(k, i) {
  const { type, item } = INDEX[k]
  if (type === 'sentence') return { kind: i % 2 ? 'dictation' : 'sentence', item, key: `${i}` }
  if (type === 'gap') return { kind: 'gap', item, key: `${i}` }
  const kind = item.anim ? (i % 2 ? 'verb' : 'listen') : single(item) && item.en.length >= 3 ? ['listen', 'type', 'fix', 'complete'][i % 4] : i % 2 ? 'type' : 'listen'
  const pool = item.anim ? ALL_WORDS.filter((w) => w.anim) : ALL_WORDS
  return { kind, item, options: wordOptions(item, pool), key: `${i}` }
}

// Practice round made from the words and sentences a child got wrong most often.
export function buildPractice(mistakes) {
  const keys = Object.entries(mistakes)
    .filter(([k, n]) => n > 0 && INDEX[k])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([k]) => k)
  return shuffle(keys).map(challengeFor)
}

// Daily mission: first the reviews that are due today (spaced review), then mixed challenges
// from the levels the child has already played, 8 in total.
export function buildMission(profile) {
  const due = dueKeys(profile.srs).filter((k) => INDEX[k]).slice(0, 6)
  const rest = buildMixed(profile).slice(0, Math.max(2, 8 - due.length))
  return [...due.map((k, i) => ({ ...challengeFor(k, i), review: true })), ...rest].map((c, i) => ({ ...c, key: `${i}` }))
}
export const dueCount = (profile) => dueKeys(profile.srs).filter((k) => INDEX[k]).length

function buildMixed(profile) {
  let levels = WORLDS.flatMap((w) => w.levels).filter((l) => profile.stars[l.id])
  if (!levels.length) levels = [WORLDS[0].levels[0]]
  const words = levels.flatMap((l) => l.pool)
  const sentences = levels.flatMap((l) => l.sentences ?? [])
  const gaps = levels.flatMap((l) => l.gaps ?? [])
  const plan = ['listen', 'type', 'gap', 'sentence', 'build', 'dictation', 'type']
  return plan.map((kind, i) => {
    if (kind === 'build') return { ...grammarRound(LEVELS[0].grammar, totalStars(profile), 1)[0], key: `${i}` }
    if ((kind === 'sentence' || kind === 'dictation') && sentences.length) return { kind, item: sample(sentences), key: `${i}` }
    if (kind === 'gap' && gaps.length) return { kind, item: sample(gaps), key: `${i}` }
    const item = sample(words)
    const k = kind === 'type' || kind === 'listen' ? kind : 'listen'
    return { kind: k, item, options: wordOptions(item, words.length >= 4 ? words : ALL_WORDS), key: `${i}` }
  })
}

export default function Level({ level, initialQueue, mode = 'normal', onExit, onFinish, onAnswer, avatar }) {
  const [queue, setQueue] = useState(() => initialQueue ?? buildQueue(level, mode))
  const [idx, setIdx] = useState(0)
  const [errors, setErrors] = useState(0)
  const [missed, setMissed] = useState([]) // keys answered wrong
  const [hits, setHits] = useState([]) // keys answered right
  const [feedback, setFeedback] = useState(null) // {ok, answer, text}
  const total = queue.length
  const current = queue[idx]

  const onResult = useCallback(
    (ok, answer, opts) => {
      if (opts?.silent) {
        if (idx + 1 >= queue.length) onFinish({ errors, missed, hits })
        else setIdx(idx + 1)
        return
      }
      setFeedback({ ok, answer, text: ok ? sample(PRAISE) : sample(TRY) })
      onAnswer?.(queue[idx].kind, keyOf(queue[idx]), ok) // parents' weekly report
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
    [idx, queue, errors, missed, hits, onFinish, onAnswer]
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
    () => ({ listen: ListenPick, tiles: SpellTiles, type: SpellType, verb: VerbPick, sentence: SentenceBuild, gap: GapPick, dictation: Dictation, complete: CompleteWord, fix: FixWord, memory: MemoryGame, wordsearch: WordSearch, crossword: Crossword, storyread: StoryRead, storyq: StoryQuestion, phonics: Phonics, say: SayWord, dialogue: DialogueListen, dialogueq: DialogueQuestion, build: SentenceBuild, spellbee: SpellingBee, rush: TimeRush })[current.kind],
    [current.kind]
  )

  return (
    <div className="level">
      <div className="level-top">
        <button className="lesson-close" onClick={onExit} aria-label="Sair da lição">
          ✕
        </button>
        <div className="progress" role="progressbar" aria-label="Progresso da lição" aria-valuenow={Math.round((idx / total) * 100)} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="progress-fill" animate={{ width: `${(idx / total) * 100}%` }} transition={{ type: 'spring', stiffness: 80 }} />
        </div>
        <span className="level-name">
          {level.icon} {level.title}
        </span>
        {!initialQueue && mode !== 'normal' && (
          <span className={`mode-tag ${mode}`} title={mode === 'hard' ? 'Você está indo muito bem: desafios mais difíceis!' : 'Versão com mais ajuda'}>
            {mode === 'hard' ? '🔥 Desafio' : '🤝 Com ajuda'}
          </span>
        )}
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
          {current.review && !current.retry && <div className="retry-tag">🧠 Revisão: você aprendeu esta antes</div>}
          <Comp item={current.item} items={current.items} options={current.options} extra={current.extra} onResult={onResult} />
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
            <div className="fb-row">
              <span className="fb-icon" aria-hidden="true">
                {isLook(avatar) ? <Avatar value={avatar} expression={feedback.ok ? 'happy' : 'sad'} animated className="fb-avatar" /> : <Mascot mood={feedback.ok ? 'happy' : 'sad'} size={40} />}
                <i>{feedback.ok ? '✓' : '✕'}</i>
              </span>
              <div className="feedback-text">
                <strong>{feedback.text}</strong>
                {feedback.answer && !feedback.mini && (
                  <span>
                    {feedback.ok ? 'Você acertou:' : 'Resposta certa:'} <b>{feedback.answer}</b>
                  </span>
                )}
              </div>
              {feedback.answer && !feedback.mini && (
                <button className="fb-say" onClick={() => speak(feedback.answer)} aria-label="Ouvir a resposta">🔊</button>
              )}
            </div>
            <motion.button className="fb-next" whileTap={{ scale: 0.97 }} onClick={next} autoFocus>
              Continuar ➜
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

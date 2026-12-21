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
import { INDEX, ALL_WORDS, LEVELS, gapFull, levelContent, practiceKeys } from '../data/levels/index.js'
import { levelStars } from '../lib/levels'
import { dueKeys } from '../lib/srs'
import { speak } from '../lib/speech'
import { useDifficulty } from '../lib/difficulty'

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
// Options for a word: the right one plus n-1 others with different pictures.
// similar (harder levels): prefer words that look alike (same first letter or close length).
const isText = (pic) => /^[\p{L}\p{N}\s]+$/u.test(pic ?? '') // letters, numbers, day names: not an emoji
export function wordOptions(item, pool, n = 4, similar = false) {
  // verbs ("to run") only compete with other verbs
  const same = (w) => !item.anim || Boolean(w.anim)
  let others = pool.filter((w) => w.en !== item.en && w.emoji !== item.emoji && same(w))
  // small lessons: fill up with other words (same kind of picture first: letters with letters, etc.)
  if (others.length < n - 1) {
    const seen = new Set([item.en, ...others.map((w) => w.en)])
    const extra = ALL_WORDS.filter((w) => !seen.has(w.en) && w.emoji !== item.emoji && same(w) && isText(w.emoji) === isText(item.emoji))
    others = [...others, ...pick(extra, n - 1 - others.length)]
  }
  if (!similar) return shuffle([item, ...pick(others, n - 1)])
  const close = (w) => (w.en[0]?.toLowerCase() === item.en[0]?.toLowerCase() ? 2 : 0) + (Math.abs(w.en.length - item.en.length) <= 1 ? 1 : 0)
  const ranked = shuffle(others).sort((a, b) => close(b) - close(a))
  return shuffle([item, ...ranked.slice(0, n - 1)])
}

function buildQueue(level, mode = 'normal', diff = {}) {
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
    // higher levels spell with the keyboard instead of letter tiles
    return diff.typing && k === 'tiles' ? 'type' : k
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
    return { kind, item, options: wordOptions(item, [...level.pool, ...(level.review ?? [])], diff.choices ?? 4, diff.similar), key: `${i}` }
  })
}

// A story round: read it, then answer its questions.
export const storyQueue = (story) => [
  { kind: 'storyread', item: story, key: 'read' },
  ...story.questions.map((q, i) => ({ kind: 'storyq', item: { story, q }, options: shuffle(q.options), key: `q${i}` })),
]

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
  const keys = practiceKeys(mistakes).slice(0, 8)
  return shuffle(keys).map(challengeFor)
}

// Daily mission: first the reviews that are due today (spaced review), then mixed challenges
// from the levels the child has already played, 8 in total.
export function buildMission(profile, lv) {
  const due = dueKeys(profile.srs).filter((k) => INDEX[k]).slice(0, 6)
  const rest = buildMixed(profile, lv).slice(0, Math.max(2, 8 - due.length))
  return [...due.map((k, i) => ({ ...challengeFor(k, i), review: true })), ...rest].map((c, i) => ({ ...c, key: `${i}` }))
}
export const dueCount = (profile) => dueKeys(profile.srs).filter((k) => INDEX[k]).length

// Mixed challenges from lessons already played: mostly from the current level,
// about 1 in 3 from levels before it (so nothing learned is forgotten).
function buildMixed(profile, lv = LEVELS[0]) {
  const played = (l) => profile.stars[l.id]
  let cur = lv.worlds.flatMap((w) => w.levels).filter(played)
  if (!cur.length) cur = [lv.worlds[0].levels[0]]
  const old = LEVELS.filter((x) => x.order < lv.order).flatMap((x) => x.worlds.flatMap((w) => w.levels)).filter(played)
  const from = (i) => (old.length && i % 3 === 2 ? old : cur)
  const words = (i) => from(i).flatMap((l) => l.pool)
  const sentences = (i) => from(i).flatMap((l) => l.sentences ?? [])
  const gaps = (i) => from(i).flatMap((l) => l.gaps ?? [])
  const plan = ['listen', 'type', 'gap', 'sentence', 'build', 'dictation', 'type']
  return plan.map((kind, i) => {
    if (kind === 'build' && lv.grammar?.length) return { ...grammarRound(lv.grammar, levelStars(profile, lv), 1)[0], key: `${i}` }
    if ((kind === 'sentence' || kind === 'dictation') && sentences(i).length) return { kind, item: sample(sentences(i)), key: `${i}` }
    if (kind === 'gap' && gaps(i).length) return { kind, item: sample(gaps(i)), key: `${i}` }
    const ws = words(i)
    const item = sample(ws)
    const k = kind === 'type' || kind === 'listen' ? kind : 'listen'
    return { kind: k, item, options: wordOptions(item, ws.length >= 4 ? ws : ALL_WORDS, lv.difficulty?.choices ?? 4, lv.difficulty?.similar), key: `${i}` }
  })
}

// The level test ("Prova do nível"): 20 questions over the whole level, every skill.
// No second chances inside the test; the score is the share of right answers.
export function buildExam(lv) {
  const { words, sentences, gaps } = levelContent(lv)
  const singles = words.filter((w) => single(w) && w.en.length >= 3)
  const d = lv.difficulty ?? {}
  const wq = (kind, item, i) => ({ kind, item, options: wordOptions(item, words, d.choices ?? 4, d.similar), key: `${i}` })
  const ws = shuffle(words)
  const ss = shuffle(singles)
  const out = []
  ws.slice(0, 4).forEach((it) => out.push(wq('listen', it)))
  ss.slice(0, 3).forEach((it) => out.push(wq('type', it)))
  if (ss[3]) out.push(wq('complete', ss[3]))
  if (ss[4]) out.push(wq('fix', ss[4]))
  shuffle(gaps).slice(0, 4).forEach((it) => out.push({ kind: 'gap', item: it }))
  // only the grammar steps the level teaches (Level 1's ladder goes further, for the games room)
  const steps = lv.grammar?.slice(0, lv.exam.grammarSteps ?? lv.grammar.length) ?? []
  if (steps.length) grammarRound(steps, 999, 3).filter((c) => c.kind === 'build').slice(0, 2).forEach((c) => out.push(c))
  const sn = shuffle(sentences)
  sn.slice(0, 2).forEach((it) => out.push({ kind: 'sentence', item: it }))
  if (sn[2]) out.push({ kind: 'dictation', item: sn[2] })
  let queue = shuffle(out)
  const dlg = lv.dialogues?.length ? sample(lv.dialogues) : null
  if (dlg) queue = [...queue, { kind: 'dialogue', item: dlg }, ...dlg.questions.slice(0, 2).map((q) => ({ kind: 'dialogueq', item: { dialogue: dlg, q }, options: shuffle(q.options) }))]
  return queue.map((c, i) => ({ ...c, key: `${i}` }))
}
// Questions that count in the score (listening to the dialogue does not).
export const examQuestions = (queue) => queue.filter((c) => c.kind !== 'dialogue' && c.kind !== 'storyread').length

export default function Level({ level, initialQueue, mode = 'normal', onExit, onFinish, onAnswer, avatar }) {
  const diff = useDifficulty()
  const [queue, setQueue] = useState(() => initialQueue ?? buildQueue(level, mode, diff))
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
        if (!level.noRetry) setQueue((q) => (q[idx].retry ? q : [...q, { ...q[idx], retry: true, key: `${q[idx].key}r` }]))
      }
    },
    [idx, queue, errors, missed, hits, onFinish, onAnswer, level.noRetry]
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
    () => current && ({ listen: ListenPick, tiles: SpellTiles, type: SpellType, verb: VerbPick, sentence: SentenceBuild, gap: GapPick, dictation: Dictation, complete: CompleteWord, fix: FixWord, memory: MemoryGame, wordsearch: WordSearch, crossword: Crossword, storyread: StoryRead, storyq: StoryQuestion, phonics: Phonics, say: SayWord, dialogue: DialogueListen, dialogueq: DialogueQuestion, build: SentenceBuild, spellbee: SpellingBee, rush: TimeRush })[current.kind],
    [current]
  )

  // Nothing to play (e.g. no practice words left): say so instead of breaking the screen.
  if (!current || !Comp) return <EmptyRound level={level} onExit={onExit} />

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

function EmptyRound({ level, onExit }) {
  return (
    <div className="level level-empty">
      <div className="card" style={{ textAlign: 'center', padding: '2rem', margin: 'auto', maxWidth: 420 }}>
        <div style={{ fontSize: '3rem' }} aria-hidden>{level.practice ? '🎉' : '🦉'}</div>
        <h2>{level.practice ? 'Nenhum erro para treinar!' : 'Esta rodada está vazia'}</h2>
        <p>{level.practice ? 'Você já treinou todas as palavras que errou. Continue jogando!' : 'Não encontramos atividades aqui. Tente outra lição.'}</p>
        <button className="btn btn-primary" onClick={onExit}>Voltar</button>
      </div>
    </div>
  )
}

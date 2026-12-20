import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProfileSelect from './components/ProfileSelect'
import ParentArea from './components/ParentArea'
import WorldMap, { worldUnlocked, TopBar, TabBar } from './components/WorldMap'
import Journey from './components/Journey'
import { INDEX, levelById } from './data/levels/index.js'
import { currentLevel, examState, applyExam } from './lib/levels'
import LevelsScreen from './components/LevelsScreen'
import ExamEnd from './components/ExamEnd'
import DifficultyProvider from './components/DifficultyProvider'
import { ALL_PHONICS } from './data/phonics'
import { pick, sample } from './lib/util'
import { homeMission, HOME_MISSIONS } from './data/home'
import Level, { buildPractice, buildMission, buildExam, examQuestions, miniQueue, MINI, gameItems, dueCount, storyQueue } from './components/Level'
import { dialogueQueue, grammarQueue } from './lib/rounds'
import { review, difficulty } from './lib/srs'
import GamesRoom from './components/GamesRoom'
import Puzzle from './components/Puzzle'
import Prizes from './components/Prizes'
import Results from './components/Results'
import Medals from './components/Medals'
import { earnedMedals } from './data/medals'
import { loadState, saveState, newProfile, starsFor, today, streak } from './lib/storage'
import { track } from './lib/sync'
import useCloudSync from './lib/useCloudSync'
import { recordAnswer, recordDone, recordTime } from './lib/activity'
import { RULES, DEFAULT_REWARDS, DEFAULT_FAMILY, addExtra } from './data/points'
import { PIECES, puzzleState } from './data/puzzles'
import { setMuted } from './lib/sfx'
import { isImage } from './components/Avatar'
import { PHOTO_LOOK } from './photo/photoFlag'
import { savePhoto } from './photo/photoStore'

// 3D rooms load only when opened (three.js is big)
const Explore3D = lazy(() => import('./explore3d/Explore3D'))

const PRACTICE = { id: 'practice', title: 'Treino dos erros', icon: '💪', practice: true }
const MISSION = { id: 'mission', title: 'Missão do dia', icon: '⭐', mission: true }
// Last place the child can open in a level (the journey starts there).
const lastOpenWorld = (p, lv) => (p ? lv.worlds.reduce((acc, _, i) => (worldUnlocked(lv.worlds, p, i) ? i : acc), 0) : 0)

export default function App() {
  const [state, setState] = useState(loadState)
  const [screen, setScreen] = useState(() => (loadState().activeId ? 'journey' : 'profiles'))
  const profile = state.profiles.find((p) => p.id === state.activeId)
  // The level on screen: the child's current level, or an older one being revisited (tela Níveis).
  const [viewLevel, setViewLevel] = useState(null)
  const lv = viewLevel ? levelById(viewLevel) : currentLevel(profile)
  const WORLDS = lv.worlds
  const [placeIdx, setWorldIdx] = useState(() => lastOpenWorld(profile, currentLevel(profile)))
  // levels have different numbers of places: never point past the last one
  const worldIdx = Math.min(placeIdx, WORLDS.length - 1)
  const [levelIdx, setLevelIdx] = useState(0)
  const [special, setSpecial] = useState(null) // { level, queue } for practice and daily mission
  const [run, setRun] = useState(0) // bump to restart a level
  const [result, setResult] = useState(null)
  const [showMedals, setShowMedals] = useState(false)
  const [back, setBack] = useState('map') // where a free round (game, story) returns to
  const cloud = useCloudSync(state, setState)

  useEffect(() => {
    saveState(state)
    // With sync on (after the family login), each change also goes to the offline outbox.
    if (state.settings.sync) track(state)
  }, [state])
  useEffect(() => {
    setMuted(!state.settings.sound)
  }, [state.settings.sound])
  useEffect(() => {
    // Old picture avatars (saved in the profile, so synced) move to this device only (src/photo);
    // the profile keeps just the photo=1 flag. Runs once per such profile, then finds nothing.
    const old = state.profiles.filter((p) => isImage(p.avatar))
    if (!old.length) return
    Promise.all(old.map((p) => savePhoto(p.id, { image: p.avatar, landmarks: null }).then(() => p.id)))
      .then((ids) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (ids.includes(p.id) && isImage(p.avatar) ? { ...p, avatar: PHOTO_LOOK } : p)) })))
      .catch(() => {}) // could not save here: keep the old avatar and try again next time
  }, [state.profiles])

  const world = WORLDS[worldIdx]
  const level = special ? special.level : world.levels[levelIdx]

  const play = (wi, i) => {
    setSpecial(null)
    setWorldIdx(wi)
    setLevelIdx(i)
    setRun((r) => r + 1)
    setScreen('level')
  }
  const startSpecial = (lvl, queue) => {
    setSpecial({ level: lvl, queue })
    setRun((r) => r + 1)
    setScreen('level')
  }
  const practice = () => startSpecial(PRACTICE, buildPractice(profile.mistakes))
  const mission = () => startSpecial(MISSION, buildMission(profile, currentLevel(profile)))
  // The level test: no second chances inside it; the score is the share of right answers.
  const startExam = (level) => {
    const queue = buildExam(level)
    startSpecial({ id: `exam-${level.id}`, title: `Prova · ${level.title}`, icon: '🏰', exam: level.id, noRetry: true, total: examQuestions(queue) }, queue)
  }
  const openLevel = (id) => {
    setViewLevel(id === profile.level ? null : id)
    setWorldIdx(lastOpenWorld(profile, levelById(id)))
    setScreen('journey')
  }
  // Free play in the games room, with the words of the current world
  const gameWorld = profile && worldUnlocked(WORLDS, profile, worldIdx) ? world : WORLDS[lastOpenWorld(profile, lv)]
  const playGame = (g) => {
    if (g.kind === 'explore3d') {
      setBack('games')
      setSpecial({ level: { id: 'explore3d', title: g.title, icon: g.icon, free: true, game: g }, queue: [] })
      setScreen('explore3d')
      return
    }
    const pool = gameWorld.levels.flatMap((l) => l.pool)
    const lvl = { id: 'games', title: g.title, icon: g.icon, free: true, game: g }
    setBack('games')
    // arcade games keep their best scores on the profile (profile.records, synced)
    const extra = { records: profile.records ?? {}, save: (key, best) => updateProfile((p) => ({ ...p, records: { ...(p.records ?? {}), [key]: { best, at: new Date().toISOString() } } })) }
    const queue = g.kind === 'spellbee' || g.kind === 'rush'
      ? [{ kind: g.kind, items: [], key: '0', extra }]
      : g.kind === 'dialogue'
      ? dialogueQueue(sample(lv.dialogues.length ? lv.dialogues : levelById('L1').dialogues))
      : g.kind === 'build'
      ? grammarQueue(profile, lv.grammar.length ? lv : levelById('L1'))
      : g.kind === 'phonics'
      ? pick(ALL_PHONICS, 8).map((item, i) => ({ kind: 'phonics', item, key: `${i}` }))
      : MINI.includes(g.kind)
      ? [miniQueue(g.kind, pool)]
      : gameItems(pool, 6).map((item, i) => ({ kind: g.kind, item, key: `${i}` }))
    startSpecial(lvl, queue)
  }
  const playStory = (story, from) => {
    setBack(from)
    startSpecial({ id: 'story', title: story.pt, icon: '📖', free: true, story }, storyQueue(story))
  }
  const missionDone = profile?.missions?.includes(today())
  const rewards = state.settings.rewards ?? DEFAULT_REWARDS
  const redeem = (r) =>
    updateProfile((p) => {
      const np = { ...p, points: (p.points ?? 0) - r.cost, redeemed: [...(p.redeemed ?? []), { uid: crypto.randomUUID?.() ?? `${r.id}-${Date.now()}`, id: r.id, emoji: r.emoji, name: r.name, cost: r.cost, date: new Date().toISOString() }] }
      const earned = earnedMedals(np)
      return { ...np, medals: [...np.medals, ...earned.filter((m) => !np.medals.includes(m))] }
    })

  // Weekly report: each answer, and the minutes actually played (see src/lib/activity.js).
  const onAnswer = useCallback((kind, word, ok) => setState((s) => ({ ...s, profiles: s.profiles.map((x) => (x.id === s.activeId ? recordAnswer(x, kind, word, ok) : x)) })), [])
  const playing = Boolean(state.activeId) && screen !== 'profiles' && screen !== 'parents'
  useEffect(() => {
    if (!playing) return
    let acc = 0
    let last = Date.now()
    const touch = () => (last = Date.now())
    const flush = () => {
      if (acc < 1000) return
      const ms = acc
      acc = 0
      setState((s) => ({ ...s, profiles: s.profiles.map((x) => (x.id === s.activeId ? recordTime(x, ms) : x)) }))
    }
    const tick = setInterval(() => {
      // counts only while the app is on screen and someone touched it in the last minute
      if (document.visibilityState === 'visible' && Date.now() - last < 60000) acc += 5000
      if (acc >= 60000) flush()
    }, 5000)
    const hide = () => document.visibilityState === 'hidden' && flush()
    window.addEventListener('pointerdown', touch)
    window.addEventListener('keydown', touch)
    document.addEventListener('visibilitychange', hide)
    return () => {
      clearInterval(tick)
      window.removeEventListener('pointerdown', touch)
      window.removeEventListener('keydown', touch)
      document.removeEventListener('visibilitychange', hide)
      flush()
    }
  }, [playing])

  const updateProfile = (fn) => setState((s) => ({ ...s, profiles: s.profiles.map((x) => (x.id === s.activeId ? fn(x) : x)) }))
  const placePiece = (worldId, piece) =>
    updateProfile((p) => {
      const z = p.puzzles?.[worldId] ?? { placed: [], bonus: 0 }
      const np = { ...p, puzzles: { ...p.puzzles, [worldId]: { ...z, placed: [...new Set([...(z.placed ?? []), piece])] } } }
      const earned = earnedMedals(np)
      return { ...np, medals: [...np.medals, ...earned.filter((m) => !np.medals.includes(m))] }
    })

  const finish = ({ errors, missed, hits }) => {
    const stars = starsFor(errors)
    const p = { ...profile, mistakes: { ...profile.mistakes }, puzzles: { ...profile.puzzles } }
    const piecesBefore = puzzleState(profile, world).earned
    let pieces = 0
    let pts = 0
    let note = ''
    const extra = (want) => {
      const { got, extras } = addExtra(p, want)
      p.extras = extras
      if (!got) note = 'Você já ganhou todos os pontos extras de hoje. Amanhã tem mais!'
      return got
    }
    missed.forEach((k) => (p.mistakes[k] = (p.mistakes[k] ?? 0) + 1))
    if (!special?.level.free) {
      p.srs = review(p.srs, hits, missed, (k) => !!INDEX[k])
      p.recent = [...(p.recent ?? []), ...hits.map(() => true), ...missed.map(() => false)].slice(-40)
    }
    let exam = null
    if (special?.level.exam) {
      const level = levelById(special.level.exam)
      const st = examState(profile, level)
      const total = special.level.total || 1
      const score = Math.max(0, total - errors) / total
      const res = applyExam(p, level, score, st.passMark)
      Object.assign(p, res.profile)
      if (res.pass && res.first) {
        pts += level.reward.points
        note = 'bônus por passar de nível'
      }
      exam = { level, score, right: Math.max(0, total - errors), total, passMark: st.passMark, pass: res.pass, first: res.first, next: res.next }
      if (res.pass) setViewLevel(null)
    } else if (special?.level.mission) {
      if (!p.missions.includes(today())) {
        p.missions = [...p.missions, today()].slice(-120)
        pts += RULES.mission
        // bonus piece goes to the first unlocked world whose puzzle still needs pieces
        const target = WORLDS.find((w, i) => i <= lastOpenWorld(profile, lv) && puzzleState(p, w).earned < PIECES)
        if (target) {
          const z = p.puzzles[target.id] ?? { placed: [], bonus: 0 }
          p.puzzles[target.id] = { ...z, bonus: (z.bonus ?? 0) + 1 }
          pieces = 1
        }
      }
    } else if (special?.level.story) {
      const id = special.level.story.id
      if (!p.stories?.includes(id) && errors === 0) {
        p.stories = [...(p.stories ?? []), id]
        pts += RULES.story
        note = 'Historinha perfeita!'
      } else if (!p.stories?.includes(id)) {
        note = `Acerte todas as perguntas para ganhar ${RULES.story} pontos com esta historinha.`
      } else pts += extra(RULES.game)
    } else if (special?.level.free) {
      pts += extra(RULES.game)
    } else if (special) {
      pts += extra(RULES.practice)
      hits.forEach((k) => (p.mistakes[k] = Math.max(0, (p.mistakes[k] ?? 0) - 1)))
      Object.keys(p.mistakes).forEach((k) => p.mistakes[k] === 0 && delete p.mistakes[k])
      p.practiced = (p.practiced ?? 0) + 1
    } else {
      const before = p.stars[level.id] ?? 0
      if (stars > before) pts += (stars - before) * RULES.perStar
      else if (before === 3) pts += extra(RULES.replay)
      else note = `Faça ${before + 1} estrelas para ganhar mais pontos nesta fase.`
      p.stars = { ...p.stars, [level.id]: Math.max(before, stars) }
      pieces = puzzleState(p, world).earned - piecesBefore
    }
    p.played += 1
    p.lastPlayed = new Date().toISOString()
    if (!p.days.includes(today())) {
      p.days = [...p.days, today()].slice(-60)
      const s = streak(p.days)
      if (s > 0 && s % 7 === 0) {
        pts += RULES.streakBonus
        note = `${s} dias seguidos! +${RULES.streakBonus} pontos de bônus 🔥`
      }
    }
    p.points = (p.points ?? 0) + pts
    p.pointsTotal = (p.pointsTotal ?? 0) + pts
    const earned = earnedMedals(p)
    const newMedals = earned.filter((m) => !p.medals.includes(m))
    p.medals = [...p.medals, ...newMedals]
    // keep the activity recorded during the round (it lives in the newest state), plus one round done
    setState((s) => ({ ...s, profiles: s.profiles.map((x) => (x.id === p.id ? recordDone({ ...p, activity: x.activity }) : x)) }))
    setResult({ stars, errors, missed, newMedals, pieces, points: pts, pointsNote: note, exam })
    setScreen(exam ? 'examend' : 'results')
  }

  const nextTarget = () => {
    if (special) return null
    if (levelIdx + 1 < world.levels.length) return [worldIdx, levelIdx + 1]
    return null
  }

  // Leaving a player (switch player): forget who is logged in, so the next one types a password.
  const toProfiles = () => {
    setState((s) => ({ ...s, activeId: null }))
    setScreen('profiles')
  }

  const view = (() => {
    if (screen === 'parents') return <ParentArea state={state} setState={setState} cloud={cloud} onClose={() => setScreen('profiles')} />
    if (screen === 'profiles' || !profile)
      return (
        <ProfileSelect
          profiles={state.profiles}
          onPick={(id) => {
            setState((s) => ({ ...s, activeId: id }))
            const picked = state.profiles.find((p) => p.id === id)
            setViewLevel(null)
            setWorldIdx(lastOpenWorld(picked, currentLevel(picked)))
            setScreen('journey')
          }}
          onCreate={(name, avatar, cred, photo) => {
            const p = { ...newProfile(name, avatar), cred }
            if (photo) savePhoto(p.id, photo) // only on this device
            setState((s) => ({ ...s, profiles: [...s.profiles, p], activeId: p.id }))
            setWorldIdx(0)
            setViewLevel(null)
            setScreen('journey')
          }}
          cloud={cloud}
          onUpdate={(id, name, avatar, cred) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? { ...p, name, avatar, ...(cred ? { cred } : {}) } : p)) }))}
          onSetCred={(id, cred) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? { ...p, cred } : p)) }))}
          onParents={() => setScreen('parents')}
        />
      )
    const top = (
      <TopBar profile={profile} sound={state.settings.sound}
        onToggleSound={() => setState((s) => ({ ...s, settings: { ...s.settings, sound: !s.settings.sound } }))}
        onSwitch={toProfiles} onMedals={() => setShowMedals(true)} onPrizes={() => setScreen('prizes')}
        onSaveAvatar={(avatar) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === s.activeId ? { ...p, avatar } : p)) }))} />
    )
    const tabs = (
      <TabBar active={screen === 'map' || screen === 'levels' ? 'journey' : screen} profile={profile} missionDone={missionDone} reviews={dueCount(profile)}
        onJourney={() => setScreen('journey')} onMission={mission} onGames={() => setScreen('games')}
        onPrizes={() => setScreen('prizes')} onPractice={practice} />
    )
    if (screen === 'journey')
      return <Journey level={lv} worlds={WORLDS} profile={profile} top={top} tabs={tabs} onOpen={(i) => { setWorldIdx(i); setScreen('map') }}
        revisit={Boolean(viewLevel)} onLevels={() => setScreen('levels')} exam={examState(profile, lv)} onExam={() => startExam(lv)} />
    if (screen === 'levels')
      return <LevelsScreen profile={profile} viewing={lv.id} onOpen={openLevel} onExam={(l) => startExam(l)} onBack={() => setScreen('journey')} tabs={tabs} />
    if (screen === 'examend')
      return <ExamEnd {...result} profile={profile} onRetry={() => startExam(result.exam.level)} onJourney={() => { setWorldIdx(lastOpenWorld(profile, currentLevel(profile))); setScreen('journey') }} />
    if (screen === 'map')
      return (
        <WorldMap worlds={WORLDS} worldIdx={worldIdx} setWorldIdx={setWorldIdx} profile={profile} tabs={tabs} onBack={() => setScreen('journey')}
          onPlay={(i) => play(worldIdx, i)} story={lv.stories.find((st) => st.world === world.id)} onStory={(st) => playStory(st, 'map')} />
      )
    if (screen === 'games')
      return (
        <GamesRoom world={gameWorld} onPlay={playGame} onBack={() => setScreen('journey')} tabs={tabs}
          stories={lv.stories.filter((st) => { const wi = WORLDS.findIndex((w) => w.id === st.world); return wi >= 0 && (profile.stars[WORLDS[wi].levels[2].id] ?? 0) > 0 })}
          storiesDone={profile.stories ?? []} onStory={(st) => playStory(st, 'games')}
          home={homeMission(profile.id, today(), lv.homeMissions?.length ? lv.homeMissions : HOME_MISSIONS)} level={lv} homeDone={profile.homeDays?.includes(today())}
          onHomeDone={() => updateProfile((p) => p.homeDays?.includes(today()) ? p : { ...p, homeDays: [...(p.homeDays ?? []), today()].slice(-60), points: (p.points ?? 0) + RULES.home, pointsTotal: (p.pointsTotal ?? 0) + RULES.home })}
          onPuzzle={() => setScreen('puzzle')} puzzleInfo={`${puzzleState(profile, gameWorld).placed.length}/${PIECES} peças`} />
      )
    if (screen === 'prizes')
      return (
        <Prizes profile={profile} rewards={rewards} onRedeem={redeem} tabs={tabs} profiles={state.profiles} family={state.settings.family ?? DEFAULT_FAMILY}
          onSaveFamily={(f) => setState((s) => ({ ...s, settings: { ...s.settings, family: f } }))} onBack={() => setScreen('journey')}
          onSaveRewards={(l) => setState((s) => ({ ...s, settings: { ...s.settings, rewards: l } }))} />
      )
    if (screen === 'puzzle')
      return (
        <Puzzle
          worlds={WORLDS}
          worldIdx={worldIdx}
          setWorldIdx={setWorldIdx}
          profile={profile}
          onPlace={placePiece}
          onBack={() => setScreen('games')}
        />
      )
    if (screen === 'explore3d')
      return (
        <Suspense fallback={<p className="x3d-loading">Carregando o lugar em 3D…</p>}>
          <Explore3D onBack={() => setScreen('games')} onFinish={finish} />
        </Suspense>
      )
    if (screen === 'level')
      return <Level key={run} level={level} initialQueue={special?.queue} mode={difficulty(profile.recent)} onExit={() => setScreen(special?.level.free ? back : special?.level.exam ? 'journey' : 'map')} onFinish={finish} onAnswer={onAnswer} avatar={profile.avatar} />
    const next = nextTarget()
    return (
      <Results
        level={level}
        {...result}
        hasNext={!!next}
        onMap={() => setScreen(special?.level.free ? back : 'map')}
        onRetry={() => (special?.level.story ? playStory(special.level.story, back) : special?.level.free ? playGame(special.level.game) : special?.level.practice ? practice() : special ? mission() : play(worldIdx, levelIdx))}
        onNext={() => next && play(...next)}
      />
    )
  })()

  return (
    <div className="app">
      <div className="bg-blobs" aria-hidden>
        <span /> <span /> <span />
      </div>
      <AnimatePresence mode="wait">
        <motion.main key={screen === 'level' ? `level${run}` : screen} className="screen"
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.25 }}>
          <DifficultyProvider value={lv.difficulty}>{view}</DifficultyProvider>
        </motion.main>
      </AnimatePresence>
      <AnimatePresence>{showMedals && profile && <Medals profile={profile} onClose={() => setShowMedals(false)} />}</AnimatePresence>
    </div>
  )
}

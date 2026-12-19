import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ProfileSelect from './components/ProfileSelect'
import WorldMap, { worldUnlocked } from './components/WorldMap'
import Level, { buildPractice, buildMission, miniQueue, MINI, gameItems } from './components/Level'
import GamesRoom from './components/GamesRoom'
import Puzzle from './components/Puzzle'
import Prizes from './components/Prizes'
import Results from './components/Results'
import Medals from './components/Medals'
import { WORLDS } from './data/worlds'
import { earnedMedals } from './data/medals'
import { loadState, saveState, newProfile, starsFor, today, streak } from './lib/storage'
import { RULES, DEFAULT_REWARDS, addExtra } from './data/points'
import { PIECES, puzzleState } from './data/puzzles'
import { setMuted } from './lib/sfx'

const PRACTICE = { id: 'practice', title: 'Treino dos erros', icon: '💪', practice: true }
const MISSION = { id: 'mission', title: 'Missão do dia', icon: '⭐', mission: true }
const lastOpenWorld = (p) => (p ? WORLDS.reduce((acc, _, i) => (worldUnlocked(WORLDS, p, i) ? i : acc), 0) : 0)

export default function App() {
  const [state, setState] = useState(loadState)
  const [screen, setScreen] = useState(() => (loadState().activeId ? 'map' : 'profiles'))
  const profile = state.profiles.find((p) => p.id === state.activeId)
  const [worldIdx, setWorldIdx] = useState(() => lastOpenWorld(profile))
  const [levelIdx, setLevelIdx] = useState(0)
  const [special, setSpecial] = useState(null) // { level, queue } for practice and daily mission
  const [run, setRun] = useState(0) // bump to restart a level
  const [result, setResult] = useState(null)
  const [showMedals, setShowMedals] = useState(false)

  useEffect(() => {
    saveState(state)
  }, [state])
  useEffect(() => {
    setMuted(!state.settings.sound)
  }, [state.settings.sound])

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
  const mission = () => startSpecial(MISSION, buildMission(profile))
  // Free play in the games room, with the words of the current world
  const gameWorld = profile && worldUnlocked(WORLDS, profile, worldIdx) ? world : WORLDS[lastOpenWorld(profile)]
  const playGame = (g) => {
    const pool = gameWorld.levels.flatMap((l) => l.pool)
    const lvl = { id: 'games', title: g.title, icon: g.icon, free: true, game: g }
    const queue = MINI.includes(g.kind)
      ? [miniQueue(g.kind, pool)]
      : gameItems(pool, 6).map((item, i) => ({ kind: g.kind, item, key: `${i}` }))
    startSpecial(lvl, queue)
  }
  const missionDone = profile?.missions?.includes(today())
  const rewards = state.settings.rewards ?? DEFAULT_REWARDS
  const redeem = (r) =>
    updateProfile((p) => {
      const np = { ...p, points: (p.points ?? 0) - r.cost, redeemed: [...(p.redeemed ?? []), { id: r.id, emoji: r.emoji, name: r.name, cost: r.cost, date: new Date().toISOString() }] }
      const earned = earnedMedals(np)
      return { ...np, medals: [...np.medals, ...earned.filter((m) => !np.medals.includes(m))] }
    })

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
    if (special?.level.mission) {
      if (!p.missions.includes(today())) {
        p.missions = [...p.missions, today()].slice(-120)
        pts += RULES.mission
        // bonus piece goes to the first unlocked world whose puzzle still needs pieces
        const target = WORLDS.find((w, i) => i <= lastOpenWorld(profile) && puzzleState(p, w).earned < PIECES)
        if (target) {
          const z = p.puzzles[target.id] ?? { placed: [], bonus: 0 }
          p.puzzles[target.id] = { ...z, bonus: (z.bonus ?? 0) + 1 }
          pieces = 1
        }
      }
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
    setState((s) => ({ ...s, profiles: s.profiles.map((x) => (x.id === p.id ? p : x)) }))
    setResult({ stars, errors, missed, newMedals, pieces, points: pts, pointsNote: note })
    setScreen('results')
  }

  const nextTarget = () => {
    if (special) return null
    if (levelIdx + 1 < world.levels.length) return [worldIdx, levelIdx + 1]
    return null
  }

  const view = (() => {
    if (screen === 'profiles' || !profile)
      return (
        <ProfileSelect
          profiles={state.profiles}
          onPick={(id) => {
            setState((s) => ({ ...s, activeId: id }))
            setWorldIdx(lastOpenWorld(state.profiles.find((p) => p.id === id)))
            setScreen('map')
          }}
          onCreate={(name, avatar) => {
            const p = newProfile(name, avatar)
            setState((s) => ({ ...s, profiles: [...s.profiles, p], activeId: p.id }))
            setWorldIdx(0)
            setScreen('map')
          }}
          fullState={state}
          onUpdate={(id, name, avatar) => setState((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === id ? { ...p, name, avatar } : p)) }))}
          onRestore={(ns) => {
            setState(ns)
            setScreen('profiles')
          }}
          onDelete={(id) => setState((s) => ({ ...s, profiles: s.profiles.filter((p) => p.id !== id), activeId: s.activeId === id ? null : s.activeId }))}
        />
      )
    if (screen === 'map')
      return (
        <WorldMap
          worlds={WORLDS}
          worldIdx={worldIdx}
          setWorldIdx={setWorldIdx}
          profile={profile}
          sound={state.settings.sound}
          onToggleSound={() => setState((s) => ({ ...s, settings: { ...s.settings, sound: !s.settings.sound } }))}
          onPlay={(i) => play(worldIdx, i)}
          onSwitch={() => setScreen('profiles')}
          onMedals={() => setShowMedals(true)}
          onPractice={practice}
          onMission={mission}
          missionDone={missionDone}
          onPrizes={() => setScreen('prizes')}
          onGames={() => setScreen('games')}
        />
      )
    if (screen === 'games')
      return (
        <GamesRoom world={gameWorld} onPlay={playGame} onBack={() => setScreen('map')}
          onPuzzle={() => setScreen('puzzle')} puzzleInfo={`${puzzleState(profile, gameWorld).placed.length}/${PIECES} peças`} />
      )
    if (screen === 'prizes')
      return (
        <Prizes profile={profile} rewards={rewards} onRedeem={redeem} onBack={() => setScreen('map')}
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
    if (screen === 'level')
      return <Level key={run} level={level} initialQueue={special?.queue} onExit={() => setScreen(special?.level.free ? 'games' : 'map')} onFinish={finish} />
    const next = nextTarget()
    return (
      <Results
        level={level}
        {...result}
        hasNext={!!next}
        onMap={() => setScreen(special?.level.free ? 'games' : 'map')}
        onRetry={() => (special?.level.free ? playGame(special.level.game) : special?.level.practice ? practice() : special ? mission() : play(worldIdx, levelIdx))}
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
          {view}
        </motion.main>
      </AnimatePresence>
      <AnimatePresence>{showMedals && profile && <Medals profile={profile} onClose={() => setShowMedals(false)} />}</AnimatePresence>
    </div>
  )
}

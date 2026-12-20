import { useEffect } from 'react'
import { DifficultyContext } from '../lib/difficulty'
import { setSpeechRate } from '../lib/speech'
import { DIFFICULTY } from '../data/levels/index.js'

// Gives every screen below it the difficulty of the level being played
// (see DIFFICULTY in src/data/levels/index.js) and sets the speed of the English voice.
export default function DifficultyProvider({ value, children }) {
  const rate = value?.audioRate
  useEffect(() => {
    if (rate) setSpeechRate(rate)
  }, [rate])
  return <DifficultyContext.Provider value={value ?? DIFFICULTY[0]}>{children}</DifficultyContext.Provider>
}

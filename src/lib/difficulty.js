// How hard the games are right now: the `difficulty` of the level being played
// (src/data/levels/index.js, DIFFICULTY). App provides it; any challenge or game reads it with useDifficulty().
import { createContext, useContext } from 'react'
import { DIFFICULTY } from '../data/levels/index.js'

export const DifficultyContext = createContext(DIFFICULTY[0])
export const useDifficulty = () => useContext(DifficultyContext)

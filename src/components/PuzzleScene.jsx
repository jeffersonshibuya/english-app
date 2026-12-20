import { puzzleFor } from '../data/puzzles'

// Draws the world's scene. viewBox picks which part to show (a whole picture or one piece).
export default function PuzzleScene({ world, viewBox = '0 0 300 300', className }) {
  const pz = puzzleFor(world)
  const id = `g-${world.id}`
  return (
    <svg className={className} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pz.sky[0]} />
          <stop offset="1" stopColor={pz.sky[1]} />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pz.ground[0]} />
          <stop offset="1" stopColor={pz.ground[1]} />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill={`url(#${id}-sky)`} />
      <path d={`M0 ${pz.horizon} Q 150 ${pz.horizon - 30} 300 ${pz.horizon} V300 H0 Z`} fill={`url(#${id}-ground)`} />
      {pz.items.map(([e, x, y, size], i) => (
        <text key={i} x={x} y={y} fontSize={size} textAnchor="middle" dominantBaseline="central">
          {e}
        </text>
      ))}
    </svg>
  )
}

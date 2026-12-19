// The nameable objects. Each one is drawn around its own origin (floor or surface at y = 0).
import { Box, Cyl, Ball, Ring, Mat } from './parts'

const WOOD = '#c98b5a'
const WOOD_DARK = '#9c6a43'
const WHITE = '#fbf8f3'
const METAL = '#c9d1dc'

export function Bed() {
  return (
    <group>
      <Box size={[2.2, 0.45, 3]} pos={[0, 0.32, 0]} color={WOOD} r={0.1} />
      {[[-1, -1.4], [1, -1.4], [-1, 1.4], [1, 1.4]].map(([x, z]) => (
        <Cyl key={`${x}${z}`} r={0.08} h={0.12} pos={[x, 0.06, z]} color={WOOD_DARK} />
      ))}
      <Box size={[2.08, 0.3, 2.85]} pos={[0, 0.68, 0]} color={WHITE} r={0.14} />
      <Box size={[2.12, 0.14, 1.85]} pos={[0, 0.85, 0.5]} color="#7fb3ff" r={0.07} />
      <Box size={[2.12, 0.05, 0.2]} pos={[0, 0.94, -0.3]} color="#ffffff" r={0.02} />
      <Box size={[2.3, 1.4, 0.2]} pos={[0, 0.95, -1.5]} color={WOOD} r={0.1} />
      <Box size={[1.6, 0.6, 0.06]} pos={[0, 1.15, -1.38]} color="#e8b98d" r={0.04} />
    </group>
  )
}

export function Pillow() {
  return <Box size={[1.25, 0.26, 0.62]} pos={[0, 0.13, 0]} color="#ffd9e6" r={0.13} rough={0.9} />
}

export function Lamp() {
  return (
    <group>
      <Cyl r={0.2} r2={0.24} h={0.08} pos={[0, 0.04, 0]} color="#5b4b8a" />
      <Cyl r={0.04} h={0.55} pos={[0, 0.35, 0]} color="#5b4b8a" metal={0.3} />
      <Cyl r={0.2} r2={0.36} h={0.42} pos={[0, 0.78, 0]} color="#ffd36e" emissive="#ffcc55" emissiveIntensity={0.55} seg={32} />
      <pointLight position={[0, 0.7, 0]} intensity={2.2} distance={3.5} color="#ffd59a" />
    </group>
  )
}

export function WindowPane({ w = 2, h = 1.6 }) {
  return (
    <group>
      <Box size={[w + 0.2, h + 0.2, 0.12]} pos={[0, 0, 0]} color={WHITE} r={0.05} />
      <mesh position={[0, 0, 0.065]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color="#9fd8ff" toneMapped={false} />
      </mesh>
      <mesh position={[-w * 0.18, h * 0.12, 0.07]}>
        <circleGeometry args={[h * 0.14, 24]} />
        <meshBasicMaterial color="#fff6c4" toneMapped={false} />
      </mesh>
      <mesh position={[w * 0.18, -h * 0.05, 0.07]} scale={[1.6, 0.6, 1]}>
        <circleGeometry args={[h * 0.12, 24]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <Box size={[0.07, h, 0.06]} pos={[0, 0, 0.09]} color={WHITE} r={0.02} />
      <Box size={[w, 0.07, 0.06]} pos={[0, 0, 0.09]} color={WHITE} r={0.02} />
      <Box size={[w + 0.4, 0.1, 0.3]} pos={[0, -h / 2 - 0.12, 0.12]} color={WHITE} r={0.04} />
    </group>
  )
}

export function Door({ color = '#d98c5f' }) {
  return (
    <group>
      <Box size={[1.4, 2.6, 0.1]} pos={[0, 1.3, -0.02]} color={WHITE} r={0.04} />
      <Box size={[1.2, 2.45, 0.12]} pos={[0, 1.24, 0.02]} color={color} r={0.05} />
      <Box size={[0.85, 0.85, 0.04]} pos={[0, 1.75, 0.09]} color="#ffffff" r={0.04} opacity={0.18} />
      <Box size={[0.85, 0.85, 0.04]} pos={[0, 0.7, 0.09]} color="#ffffff" r={0.04} opacity={0.18} />
      <Ball r={0.07} pos={[0.45, 1.2, 0.14]} color="#f2c14e" metal={0.6} rough={0.3} />
    </group>
  )
}

export function Closet() {
  return (
    <group>
      <Box size={[1.7, 2.6, 0.9]} pos={[0, 1.3, 0]} color="#a7c7e7" r={0.08} />
      <Box size={[0.03, 2.3, 0.02]} pos={[0, 1.35, 0.46]} color="#7f9fc2" r={0.01} />
      <Box size={[0.06, 0.4, 0.06]} pos={[-0.15, 1.4, 0.48]} color="#f2c14e" metal={0.5} r={0.02} />
      <Box size={[0.06, 0.4, 0.06]} pos={[0.15, 1.4, 0.48]} color="#f2c14e" metal={0.5} r={0.02} />
      <Box size={[1.76, 0.12, 0.95]} pos={[0, 2.62, 0]} color="#8fb2d6" r={0.04} />
    </group>
  )
}

export function Rug() {
  return (
    <group>
      <Cyl r={1.55} h={0.03} pos={[0, 0.015, 0]} color="#c9a8ff" seg={48} rough={1} />
      <Cyl r={1.2} h={0.035} pos={[0, 0.02, 0]} color="#e7d6ff" seg={48} rough={1} />
      <Cyl r={0.75} h={0.04} pos={[0, 0.025, 0]} color="#b48cff" seg={48} rough={1} />
    </group>
  )
}

export function TeddyBear() {
  const fur = '#b8794b'
  const light = '#e9c39b'
  return (
    <group>
      <Ball r={0.34} pos={[0, 0.36, 0]} scale={[1, 1.05, 0.9]} color={fur} rough={0.95} />
      <Ball r={0.2} pos={[0, 0.34, 0.24]} scale={[1, 1.1, 0.5]} color={light} rough={0.95} />
      <Ball r={0.26} pos={[0, 0.86, 0]} color={fur} rough={0.95} />
      <Ball r={0.1} pos={[0, 0.82, 0.22]} scale={[1.2, 0.9, 0.8]} color={light} />
      <Ball r={0.035} pos={[0, 0.86, 0.3]} color="#2b2350" />
      <Ball r={0.035} pos={[-0.1, 0.95, 0.22]} color="#2b2350" />
      <Ball r={0.035} pos={[0.1, 0.95, 0.22]} color="#2b2350" />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Ball r={0.1} pos={[s * 0.2, 1.06, 0]} color={fur} />
          <Ball r={0.11} pos={[s * 0.36, 0.45, 0.1]} scale={[1, 1.4, 1]} color={fur} />
          <Ball r={0.13} pos={[s * 0.2, 0.08, 0.2]} scale={[1, 0.8, 1.3]} color={fur} />
        </group>
      ))}
      <Ring r={0.17} t={0.04} pos={[0, 0.66, 0.02]} rot={[Math.PI / 2.3, 0, 0]} color="#ff6b8b" />
    </group>
  )
}

export function BallToy() {
  return (
    <group position={[0, 0.3, 0]}>
      <Ball r={0.3} color="#ff5c7a" rough={0.4} />
      <Ring r={0.3} t={0.035} rot={[Math.PI / 2, 0, 0]} color="#ffffff" />
      <Ring r={0.3} t={0.035} rot={[0, 0, 0]} color="#ffd54f" />
    </group>
  )
}

export function Clock() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <Cyl r={0.42} h={0.1} color="#ff8a65" seg={40} />
      <Cyl r={0.35} h={0.11} pos={[0, 0.01, 0]} color={WHITE} seg={40} />
      <Box size={[0.04, 0.04, 0.24]} pos={[0, 0.08, -0.1]} color="#2b2350" r={0.01} />
      <Box size={[0.17, 0.04, 0.04]} pos={[0.08, 0.08, 0]} color="#2b2350" r={0.01} />
      <Cyl r={0.04} h={0.05} pos={[0, 0.08, 0]} color="#2b2350" />
      {Array.from({ length: 12 }, (_, i) => (
        <Box key={i} size={[0.03, 0.02, 0.05]} pos={[Math.sin((i * Math.PI) / 6) * 0.29, 0.07, -Math.cos((i * Math.PI) / 6) * 0.29]} rot={[0, -(i * Math.PI) / 6, 0]} color="#7c4dff" r={0.005} />
      ))}
    </group>
  )
}

export function Book({ color = '#4f8cff' }) {
  return (
    <group>
      <Box size={[0.62, 0.14, 0.82]} pos={[0, 0.07, 0]} color={color} r={0.03} />
      <Box size={[0.56, 0.1, 0.78]} pos={[0.04, 0.07, 0]} color={WHITE} r={0.02} />
      <Box size={[0.3, 0.02, 0.3]} pos={[-0.02, 0.15, 0]} color="#ffd54f" r={0.01} />
    </group>
  )
}

export function Shelf() {
  const toys = ['#ff8a65', '#4caf50', '#7c4dff', '#ffd54f']
  return (
    <group>
      <Box size={[0.4, 0.09, 1.9]} pos={[0, 0, 0]} color={WOOD} r={0.03} />
      <Box size={[0.32, 0.3, 0.06]} pos={[0.05, -0.18, -0.75]} color={WOOD_DARK} r={0.02} />
      <Box size={[0.32, 0.3, 0.06]} pos={[0.05, -0.18, 0.75]} color={WOOD_DARK} r={0.02} />
      <Cyl r={0.12} r2={0.1} h={0.22} pos={[0.05, 0.15, -0.6]} color={toys[0]} />
      <Ball r={0.13} pos={[0.05, 0.18, -0.6]} color="#5fbf6f" scale={[1, 1.3, 1]} />
      <Box size={[0.25, 0.25, 0.25]} pos={[0.05, 0.17, -0.1]} color={toys[2]} r={0.05} />
      <Box size={[0.2, 0.2, 0.2]} pos={[0.05, 0.14, 0.25]} color={toys[3]} r={0.04} />
      <Cyl r={0.1} h={0.3} pos={[0.05, 0.19, 0.65]} color={toys[1]} />
    </group>
  )
}

export function Mirror() {
  return (
    <group>
      <mesh scale={[0.55, 1, 0.8]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 0.08, 40]} />
        <Mat color="#f2c14e" metal={0.4} rough={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.045]} scale={[0.46, 0.7, 1]}>
        <circleGeometry args={[1, 40]} />
        <Mat color="#dff1ff" metal={0.7} rough={0.08} />
      </mesh>
      <mesh position={[-0.15, 0.25, 0.05]} rotation={[0, 0, 0.6]}>
        <planeGeometry args={[0.07, 0.45]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
      </mesh>
    </group>
  )
}

// Kitchen
export function Fridge() {
  return (
    <group>
      <Box size={[1.25, 2.7, 1]} pos={[0, 1.35, 0]} color="#e9f4ff" r={0.14} rough={0.35} />
      <Box size={[1.2, 0.03, 0.02]} pos={[0, 1.75, 0.51]} color="#b8cbe0" r={0.01} />
      <Box size={[0.07, 0.5, 0.08]} pos={[-0.45, 2.15, 0.53]} color={METAL} metal={0.6} rough={0.3} r={0.03} />
      <Box size={[0.07, 0.7, 0.08]} pos={[-0.45, 1.25, 0.53]} color={METAL} metal={0.6} rough={0.3} r={0.03} />
      <Box size={[0.22, 0.28, 0.02]} pos={[0.2, 2.2, 0.52]} color="#ff8a65" r={0.02} />
      <Box size={[0.2, 0.2, 0.02]} pos={[0.25, 1.3, 0.52]} color="#7fb3ff" r={0.02} />
    </group>
  )
}

export function Stove() {
  return (
    <group>
      <Box size={[1.3, 1.05, 0.95]} pos={[0, 0.525, 0]} color={WHITE} r={0.06} />
      <Box size={[1.3, 0.04, 0.95]} pos={[0, 1.07, 0]} color="#3b3550" r={0.02} />
      {[[-0.32, -0.22], [0.32, -0.22], [-0.32, 0.22], [0.32, 0.22]].map(([x, z]) => (
        <Ring key={`${x}${z}`} r={0.16} t={0.025} pos={[x, 1.1, z]} rot={[Math.PI / 2, 0, 0]} color="#8a8aa0" metal={0.5} />
      ))}
      <Box size={[0.95, 0.55, 0.04]} pos={[0, 0.5, 0.48]} color="#2f2a45" r={0.04} opacity={0.85} />
      <Box size={[0.8, 0.05, 0.06]} pos={[0, 0.86, 0.52]} color={METAL} metal={0.6} r={0.02} />
      {[-0.4, -0.13, 0.13, 0.4].map((x) => (
        <Cyl key={x} r={0.05} h={0.05} pos={[x, 0.96, 0.49]} rot={[Math.PI / 2, 0, 0]} color="#3b3550" />
      ))}
    </group>
  )
}

export function Sink() {
  return (
    <group>
      <Box size={[1.9, 1.0, 0.95]} pos={[0, 0.5, 0]} color="#ffe6c7" r={0.06} />
      <Box size={[2, 0.08, 1]} pos={[0, 1.04, 0]} color="#f6f2ee" r={0.03} />
      <Box size={[0.9, 0.06, 0.6]} pos={[0, 1.06, 0.03]} color="#9aa6b8" r={0.04} metal={0.5} rough={0.3} />
      <Cyl r={0.04} h={0.4} pos={[0, 1.27, -0.33]} color={METAL} metal={0.7} rough={0.25} />
      <Box size={[0.07, 0.06, 0.3]} pos={[0, 1.45, -0.2]} color={METAL} metal={0.7} r={0.03} />
      <Box size={[0.03, 0.55, 0.02]} pos={[0, 0.5, 0.48]} color="#e9c9a3" r={0.01} />
    </group>
  )
}

export function Table({ top = WOOD, w = 2.4, d = 1.5 }) {
  return (
    <group>
      <Box size={[w, 0.12, d]} pos={[0, 1, 0]} color={top} r={0.05} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <Box key={`${x}${z}`} size={[0.12, 0.95, 0.12]} pos={[x * (w / 2 - 0.15), 0.475, z * (d / 2 - 0.15)]} color={WOOD_DARK} r={0.04} />
      ))}
    </group>
  )
}

export function Chair({ color = '#ff8a65' }) {
  return (
    <group>
      <Box size={[0.75, 0.1, 0.75]} pos={[0, 0.6, 0]} color={color} r={0.05} />
      <Box size={[0.75, 0.8, 0.1]} pos={[0, 1.02, 0.33]} color={color} r={0.05} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <Box key={`${x}${z}`} size={[0.08, 0.58, 0.08]} pos={[x * 0.3, 0.29, z * 0.3]} color={WOOD_DARK} r={0.03} />
      ))}
    </group>
  )
}

export function Plate() {
  return (
    <group>
      <Cyl r={0.32} r2={0.26} h={0.04} pos={[0, 0.02, 0]} color={WHITE} rough={0.3} seg={40} />
      <Ring r={0.31} t={0.018} pos={[0, 0.045, 0]} rot={[Math.PI / 2, 0, 0]} color="#7fb3ff" />
    </group>
  )
}

export function Cup() {
  return (
    <group>
      <Cyl r={0.15} r2={0.12} h={0.28} pos={[0, 0.14, 0]} color="#ff5c7a" rough={0.35} />
      <Cyl r={0.125} h={0.01} pos={[0, 0.28, 0]} color="#6b3e26" />
      <Ring r={0.08} t={0.025} pos={[0.17, 0.15, 0]} color="#ff5c7a" />
    </group>
  )
}

export function Spoon() {
  return (
    <group rotation={[0, 0.5, 0]} scale={1.4}>
      <Ball r={0.09} pos={[0, 0.03, -0.16]} scale={[0.8, 0.3, 1.1]} color={METAL} metal={0.8} rough={0.2} />
      <Box size={[0.04, 0.025, 0.3]} pos={[0, 0.03, 0.06]} color={METAL} metal={0.8} rough={0.2} r={0.01} />
    </group>
  )
}

export function Apple() {
  return (
    <group>
      <Ball r={0.17} pos={[0, 0.16, 0]} scale={[1, 0.92, 1]} color="#e8394b" rough={0.35} />
      <Cyl r={0.015} h={0.1} pos={[0, 0.34, 0]} color="#6b3e26" />
      <Ball r={0.06} pos={[0.06, 0.35, 0]} scale={[1.4, 0.4, 0.8]} color="#4caf50" />
    </group>
  )
}

export function Banana() {
  return (
    <group rotation={[Math.PI / 2, 0, 0.4]} position={[0, 0.08, 0]}>
      <Ring r={0.28} t={0.07} arc={Math.PI * 0.75} color="#ffd54f" rough={0.5} />
      <Ball r={0.03} pos={[0.28, 0, 0]} color="#6b3e26" />
    </group>
  )
}

export function Bread() {
  return (
    <group>
      <Box size={[0.65, 0.3, 0.36]} pos={[0, 0.15, 0]} color="#d99a4e" r={0.14} rough={0.9} />
      {[-0.18, 0, 0.18].map((x) => (
        <Box key={x} size={[0.06, 0.03, 0.3]} pos={[x, 0.3, 0]} rot={[0, 0.4, 0]} color="#f3c98b" r={0.01} />
      ))}
    </group>
  )
}

export function Milk() {
  return (
    <group>
      <Box size={[0.3, 0.5, 0.3]} pos={[0, 0.25, 0]} color={WHITE} r={0.03} />
      <Box size={[0.31, 0.16, 0.31]} pos={[0, 0.3, 0]} color="#7fb3ff" r={0.02} />
      <mesh position={[0, 0.58, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.215, 0.18, 4]} />
        <Mat color={WHITE} />
      </mesh>
    </group>
  )
}

// Classroom
export function Board() {
  return (
    <group>
      <Box size={[4.2, 1.8, 0.1]} pos={[0, 0, 0]} color={WOOD} r={0.04} />
      <Box size={[4, 1.6, 0.06]} pos={[0, 0, 0.04]} color="#2f6b55" r={0.03} rough={0.95} />
      {[[-1.2, 0.35, 0.9], [-0.95, 0.05, 1.4], [0.9, 0.3, 1.1], [1.0, -0.05, 0.7], [-0.4, -0.4, 1.8]].map(([x, y, w], i) => (
        <Box key={i} size={[w, 0.05, 0.01]} pos={[x, y, 0.08]} color="#eaf5ee" r={0.005} shadow={false} />
      ))}
      <Box size={[3.4, 0.08, 0.16]} pos={[0, -0.86, 0.1]} color={WOOD_DARK} r={0.02} />
      <Box size={[0.2, 0.05, 0.05]} pos={[0.8, -0.8, 0.12]} color="#ffffff" r={0.02} />
    </group>
  )
}

export function Desk() {
  return (
    <group>
      <Box size={[1.6, 0.1, 1]} pos={[0, 0.85, 0]} color="#ffd27f" r={0.04} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <Cyl key={`${x}${z}`} r={0.04} h={0.82} pos={[x * 0.7, 0.41, z * 0.4]} color="#7c4dff" metal={0.3} />
      ))}
      <Box size={[1.4, 0.18, 0.8]} pos={[0, 0.7, 0]} color="#e9bb68" r={0.03} />
    </group>
  )
}

export function Pencil() {
  return (
    <group rotation={[0, 0.3, Math.PI / 2]} scale={1.3} position={[0, 0.05, 0]}>
      <Cyl r={0.04} h={0.46} pos={[0, 0, 0]} color="#ffc93c" seg={6} />
      <mesh position={[0, 0.28, 0]} castShadow>
        <coneGeometry args={[0.04, 0.1, 6]} />
        <Mat color="#f3d6a4" />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <coneGeometry args={[0.015, 0.03, 6]} />
        <Mat color="#2b2350" />
      </mesh>
      <Cyl r={0.042} h={0.06} pos={[0, -0.25, 0]} color={METAL} metal={0.6} />
      <Cyl r={0.04} h={0.07} pos={[0, -0.31, 0]} color="#ff8fab" />
    </group>
  )
}

export function Ruler() {
  return (
    <group>
      <Box size={[0.9, 0.025, 0.15]} pos={[0, 0.0125, 0]} color="#8fd3ff" r={0.01} opacity={0.9} />
      {Array.from({ length: 9 }, (_, i) => (
        <Box key={i} size={[0.012, 0.01, i % 2 ? 0.04 : 0.07]} pos={[-0.4 + i * 0.1, 0.03, -0.04]} color="#2b2350" r={0.002} shadow={false} />
      ))}
    </group>
  )
}

export function Backpack() {
  return (
    <group>
      <Box size={[0.75, 0.95, 0.42]} pos={[0, 0.48, 0]} color="#4f8cff" r={0.18} />
      <Box size={[0.55, 0.42, 0.14]} pos={[0, 0.3, 0.24]} color="#3a6fd8" r={0.08} />
      <Box size={[0.4, 0.04, 0.02]} pos={[0, 0.42, 0.32]} color="#ffd54f" r={0.01} />
      <Ring r={0.12} t={0.03} pos={[0, 1.0, 0]} rot={[0, Math.PI / 2, 0]} arc={Math.PI} color="#2b4fa8" />
    </group>
  )
}

export function Globe() {
  return (
    <group>
      <Cyl r={0.18} r2={0.22} h={0.06} pos={[0, 0.03, 0]} color={WOOD_DARK} />
      <Cyl r={0.025} h={0.2} pos={[0, 0.15, 0]} color={WOOD_DARK} />
      <group position={[0, 0.48, 0]} rotation={[0, 0, 0.4]}>
        <Ball r={0.3} color="#4aa3ff" rough={0.4} />
        <Ball r={0.13} pos={[0.12, 0.1, 0.22]} scale={[1, 1.3, 0.5]} color="#5fbf6f" />
        <Ball r={0.11} pos={[-0.2, -0.05, 0.18]} scale={[0.8, 1.4, 0.5]} color="#5fbf6f" />
        <Ball r={0.09} pos={[0.05, -0.15, -0.25]} scale={[1.2, 0.8, 0.5]} color="#5fbf6f" />
        <Ring r={0.34} t={0.015} rot={[0, Math.PI / 2, 0]} arc={Math.PI} color="#f2c14e" metal={0.5} />
      </group>
    </group>
  )
}

export function Computer() {
  return (
    <group>
      <Box size={[0.9, 0.6, 0.06]} pos={[0, 0.55, 0]} color="#3b3550" r={0.04} />
      <mesh position={[0, 0.56, 0.035]}>
        <planeGeometry args={[0.8, 0.48]} />
        <meshBasicMaterial color="#8ad1ff" toneMapped={false} />
      </mesh>
      <Box size={[0.3, 0.06, 0.01]} pos={[-0.15, 0.65, 0.04]} color="#ffffff" r={0.005} shadow={false} />
      <Box size={[0.45, 0.06, 0.01]} pos={[-0.08, 0.53, 0.04]} color="#ffd54f" r={0.005} shadow={false} />
      <Box size={[0.08, 0.2, 0.08]} pos={[0, 0.16, -0.02]} color="#3b3550" r={0.02} />
      <Box size={[0.35, 0.04, 0.22]} pos={[0, 0.03, -0.02]} color="#3b3550" r={0.02} />
      <Box size={[0.8, 0.04, 0.26]} pos={[0, 0.02, 0.38]} color="#e9e6f5" r={0.02} />
    </group>
  )
}

export function Scissors() {
  return (
    <group scale={1.4} position={[0, 0.02, 0]}>
      <Ring r={0.06} t={0.02} pos={[-0.06, 0, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#ff5c7a" />
      <Ring r={0.06} t={0.02} pos={[0.06, 0, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#ff5c7a" />
      <Box size={[0.03, 0.015, 0.3]} pos={[-0.02, 0, -0.06]} rot={[0, 0.12, 0]} color={METAL} metal={0.8} rough={0.2} r={0.005} />
      <Box size={[0.03, 0.015, 0.3]} pos={[0.02, 0.01, -0.06]} rot={[0, -0.12, 0]} color={METAL} metal={0.8} rough={0.2} r={0.005} />
    </group>
  )
}

// Hospital
const MINT = '#8fd8c4'
export function HospitalBed() {
  return (
    <group>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <Box size={[0.07, 0.5, 0.07]} pos={[x * 0.95, 0.32, z * 1.3]} color={METAL} metal={0.6} rough={0.3} r={0.02} />
          <Ball r={0.08} pos={[x * 0.95, 0.08, z * 1.3]} color="#5b5f6e" />
        </group>
      ))}
      <Box size={[2, 0.16, 2.8]} pos={[0, 0.6, 0]} color={METAL} metal={0.5} rough={0.35} r={0.05} />
      <Box size={[1.9, 0.26, 2.7]} pos={[0, 0.8, 0]} color={WHITE} r={0.12} />
      <Box size={[1.95, 0.12, 1.7]} pos={[0, 0.96, 0.45]} color={MINT} r={0.06} />
      <Box size={[1.2, 0.24, 0.55]} pos={[0, 1.02, -0.95]} rot={[-0.25, 0, 0]} color="#ffffff" r={0.11} />
      <Box size={[2.05, 1.2, 0.12]} pos={[0, 1.05, -1.42]} color="#e9f4ff" r={0.06} />
      <Box size={[2.05, 0.7, 0.1]} pos={[0, 0.95, 1.42]} color="#e9f4ff" r={0.05} />
      {[-1, 1].map((s) => (
        <Box key={s} size={[0.06, 0.06, 1.3]} pos={[s * 1.02, 1.2, -0.3]} color={METAL} metal={0.6} r={0.02} />
      ))}
    </group>
  )
}

export function Wheelchair() {
  return (
    <group>
      <Box size={[0.75, 0.1, 0.7]} pos={[0, 0.62, 0]} color="#4f8cff" r={0.04} />
      <Box size={[0.75, 0.75, 0.08]} pos={[0, 1.0, -0.33]} color="#4f8cff" r={0.04} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Ring r={0.42} t={0.04} pos={[s * 0.45, 0.44, -0.05]} rot={[0, Math.PI / 2, 0]} color="#3a3f4e" />
          <Ring r={0.34} t={0.02} pos={[s * 0.49, 0.44, -0.05]} rot={[0, Math.PI / 2, 0]} color={METAL} metal={0.7} />
          <Cyl r={0.06} h={0.05} pos={[s * 0.3, 0.06, 0.38]} rot={[0, 0, Math.PI / 2]} color="#3a3f4e" />
          <Box size={[0.05, 0.5, 0.05]} pos={[s * 0.33, 0.33, 0.36]} color={METAL} metal={0.6} r={0.02} />
          <Box size={[0.06, 0.06, 0.55]} pos={[s * 0.38, 0.85, 0]} color="#3a3f4e" r={0.02} />
          <Box size={[0.05, 0.05, 0.3]} pos={[s * 0.33, 1.35, -0.48]} rot={[0.3, 0, 0]} color="#3a3f4e" r={0.02} />
        </group>
      ))}
    </group>
  )
}

export function Thermometer() {
  return (
    <group rotation={[0, 0, Math.PI / 2]} position={[0, 0.06, 0]}>
      <Cyl r={0.045} h={0.55} pos={[0, 0, 0]} color={WHITE} rough={0.3} />
      <Cyl r={0.02} h={0.35} pos={[0, 0.03, 0.03]} color="#ff3d5a" />
      <Ball r={0.06} pos={[0, -0.3, 0]} color="#ff3d5a" />
    </group>
  )
}

export function Medicine() {
  return (
    <group>
      <Cyl r={0.13} h={0.3} pos={[0, 0.15, 0]} color="#ff9f43" rough={0.35} opacity={0.92} />
      <Cyl r={0.135} h={0.1} pos={[0, 0.35, 0]} color={WHITE} />
      <Cyl r={0.132} h={0.12} pos={[0, 0.15, 0]} color="#ffffff" />
      <Box size={[0.08, 0.03, 0.02]} pos={[0, 0.16, 0.135]} color="#ff3d5a" r={0.005} />
    </group>
  )
}

export function Bandage() {
  return (
    <group>
      <Cyl r={0.16} h={0.14} pos={[0, 0.16, 0]} rot={[Math.PI / 2, 0, 0]} color="#fbf3e6" rough={0.95} />
      <Cyl r={0.06} h={0.145} pos={[0, 0.16, 0]} rot={[Math.PI / 2, 0, 0]} color="#e0d4c0" />
      <Box size={[0.5, 0.02, 0.14]} pos={[0.32, 0.01, 0]} color="#fbf3e6" r={0.005} />
    </group>
  )
}

export function Stethoscope() {
  return (
    <group position={[0, 0.04, 0]}>
      <Ring r={0.26} t={0.025} rot={[Math.PI / 2, 0, 0]} arc={Math.PI * 1.5} color="#2b2350" />
      <Cyl r={0.1} h={0.05} pos={[0.32, 0, 0.18]} color={METAL} metal={0.7} rough={0.25} />
      <Box size={[0.05, 0.03, 0.22]} pos={[0.2, 0, 0.12]} rot={[0, 0.6, 0]} color="#2b2350" r={0.01} />
      <Ball r={0.035} pos={[0, 0, -0.27]} color={METAL} metal={0.6} />
      <Ball r={0.035} pos={[-0.27, 0, 0]} color={METAL} metal={0.6} />
    </group>
  )
}

export function FirstAidKit() {
  return (
    <group>
      <Box size={[0.9, 0.65, 0.25]} pos={[0, 0, 0]} color="#ffffff" r={0.06} />
      <Box size={[0.94, 0.16, 0.27]} pos={[0, 0.2, 0]} color="#ff3d5a" r={0.04} />
      <Box size={[0.36, 0.1, 0.02]} pos={[0, -0.08, 0.13]} color="#ff3d5a" r={0.01} />
      <Box size={[0.1, 0.36, 0.02]} pos={[0, -0.08, 0.13]} color="#ff3d5a" r={0.01} />
      <Box size={[0.3, 0.06, 0.06]} pos={[0, 0.36, 0]} color="#c9d1dc" r={0.02} />
    </group>
  )
}

export function Plant() {
  return (
    <group>
      <Cyl r={0.26} r2={0.2} h={0.42} pos={[0, 0.21, 0]} color="#ff8a65" />
      <mesh position={[0, 0.75, 0]} castShadow>
        <icosahedronGeometry args={[0.42, 1]} />
        <Mat color="#5fbf6f" rough={0.8} />
      </mesh>
      <mesh position={[0.22, 1.05, 0.05]} castShadow>
        <icosahedronGeometry args={[0.24, 1]} />
        <Mat color="#4caf50" rough={0.8} />
      </mesh>
    </group>
  )
}

export function Mask() {
  return (
    <group position={[0, 0.05, 0]}>
      <Box size={[0.5, 0.08, 0.32]} color="#8ecbff" r={0.04} />
      {[-0.08, 0, 0.08].map((z) => (
        <Box key={z} size={[0.5, 0.005, 0.015]} pos={[0, 0.042, z]} color="#6fb2ef" r={0.002} />
      ))}
      {[-1, 1].map((s) => (
        <Ring key={s} r={0.1} t={0.012} pos={[s * 0.3, 0, 0]} rot={[Math.PI / 2, 0, 0]} arc={Math.PI} color="#ffffff" />
      ))}
    </group>
  )
}

export function HandSink() {
  return (
    <group>
      <Box size={[0.9, 0.22, 0.6]} pos={[0, 1.0, 0]} color={WHITE} r={0.1} rough={0.3} />
      <Box size={[0.65, 0.05, 0.4]} pos={[0, 1.1, 0.03]} color="#c9d6e4" r={0.04} />
      <Cyl r={0.12} r2={0.08} h={0.85} pos={[0, 0.45, -0.05]} color={WHITE} />
      <Cyl r={0.03} h={0.3} pos={[0, 1.25, -0.2]} color={METAL} metal={0.7} rough={0.25} />
      <Box size={[0.05, 0.05, 0.2]} pos={[0, 1.38, -0.12]} color={METAL} metal={0.7} r={0.02} />
      <Box size={[0.7, 0.9, 0.04]} pos={[0, 1.95, -0.28]} color="#dff1ff" r={0.04} metal={0.5} rough={0.1} />
    </group>
  )
}

// Building blocks for the 3D rooms: everything is made in code (no model or texture downloads),
// in a soft "toy" style, so the rooms work offline and load fast.
import { useContext } from 'react'
import { RoundedBox } from '@react-three/drei'

import { Glow } from './helpers'

export function Mat({ color, rough = 0.65, metal = 0, emissive, emissiveIntensity, opacity }) {
  const glow = useContext(Glow)
  return (
    <meshStandardMaterial
      color={color}
      roughness={rough}
      metalness={metal}
      emissive={emissive ?? (glow ? '#ffcf66' : '#000000')}
      emissiveIntensity={emissiveIntensity ?? glow * 0.22}
      transparent={opacity !== undefined}
      opacity={opacity ?? 1}
    />
  )
}

export function Box({ size, pos, rot, color, r = 0.06, rough, metal, shadow = true, ...m }) {
  const radius = Math.min(r, ...size.map((s) => s / 2 - 0.001))
  return (
    <RoundedBox args={size} radius={Math.max(0.001, radius)} smoothness={3} position={pos} rotation={rot} castShadow={shadow} receiveShadow>
      <Mat color={color} rough={rough} metal={metal} {...m} />
    </RoundedBox>
  )
}

export function Cyl({ r = 0.2, r2, h = 0.2, pos, rot, color, seg = 28, rough, metal, ...m }) {
  return (
    <mesh position={pos} rotation={rot} castShadow receiveShadow>
      <cylinderGeometry args={[r, r2 ?? r, h, seg]} />
      <Mat color={color} rough={rough} metal={metal} {...m} />
    </mesh>
  )
}

export function Ball({ r = 0.2, pos, scale, color, rough, metal, ...m }) {
  return (
    <mesh position={pos} scale={scale} castShadow receiveShadow>
      <sphereGeometry args={[r, 32, 24]} />
      <Mat color={color} rough={rough} metal={metal} {...m} />
    </mesh>
  )
}

export function Ring({ r = 0.3, t = 0.05, pos, rot, color, arc = Math.PI * 2, ...m }) {
  return (
    <mesh position={pos} rotation={rot} castShadow>
      <torusGeometry args={[r, t, 16, 40, arc]} />
      <Mat color={color} {...m} />
    </mesh>
  )
}


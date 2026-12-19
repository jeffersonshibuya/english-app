// The 3D room: walls, floor, light, and the objects the child can tap.
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { Glow, useCanvasTexture, drawPlanks, drawDots, drawTiles } from './helpers'

const W = 10 // room width
const D = 9 // room depth (from the back wall to the open front)
const H = 7 // wall height (tall, so no sky shows above)

function Shell({ room }) {
  const floor = useCanvasTexture(room.tiles ? drawTiles(...room.floor) : drawPlanks(...room.floor), room.tiles ? [5, 4.5] : [3, 6], `${room.id}f`)
  const wall = useCanvasTexture(drawDots(room.wall, room.wallDot), [5, 3.5], `${room.id}w`)
  const side = useCanvasTexture(drawDots(room.side, room.wallDot), [4.5, 3.5], `${room.id}s`)
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, D / 2 - 4]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={floor} roughness={0.85} />
      </mesh>
      <mesh position={[0, H / 2, -4]} receiveShadow>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      <mesh position={[-W / 2, H / 2, D / 2 - 4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial map={side} roughness={0.95} />
      </mesh>
      <mesh position={[W / 2, H / 2, D / 2 - 4]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial map={side} roughness={0.95} />
      </mesh>
      {/* baseboards and the top edge of the walls */}
      <mesh position={[0, 0.08, -3.97]}>
        <boxGeometry args={[W, 0.16, 0.06]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (W / 2 - 0.03), 0.08, D / 2 - 4]}>
          <boxGeometry args={[0.06, 0.16, D]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
      <mesh position={[0, 4.1, -3.95]}>
        <boxGeometry args={[W, 0.08, 0.1]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

const tmp = new THREE.Vector3()

function Item({ item, named, selected, wrong, onPick, showTag }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  const base = item.pos
  useFrame((st, dt) => {
    const g = ref.current
    if (!g) return
    const t = st.clock.elapsedTime
    const s = selected ? 1.06 : hover ? 1.04 : 1
    g.scale.lerp(tmp.set(s, s, s), Math.min(1, dt * 10))
    g.position.y = base[1] + (selected ? Math.abs(Math.sin(t * 5)) * 0.06 : 0)
    g.position.x = base[0] + (wrong ? Math.sin(t * 45) * 0.04 : 0)
  })
  const [hw, hh, hd] = item.hit
  return (
    <group ref={ref} position={base} rotation={item.rot}>
      <Glow.Provider value={selected ? 1 : hover ? 0.55 : 0}>
        <item.C {...item.props} />
      </Glow.Provider>
      <mesh
        position={[0, item.hy, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHover(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHover(false)
          document.body.style.cursor = ''
        }}
        onClick={(e) => {
          e.stopPropagation()
          if (e.delta > 8) return // it was a drag to look around
          onPick(item)
        }}
      >
        <boxGeometry args={[hw, hh, hd]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {named && showTag && (
        <Html position={[0, item.hy + hh / 2 + 0.25, 0]} center distanceFactor={8} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`x3d-tag ${named === 'shown' ? 'shown' : ''}`}>{named === 'shown' ? '👀' : '✓'} {item.word}</div>
        </Html>
      )}
    </group>
  )
}

export default function Scene({ room, named, selected, wrong, onPick, portrait }) {
  return (
    <>
      <color attach="background" args={['#cdbdf5']} />
      <fog attach="fog" args={['#cdbdf5', 14, 24]} />
      <hemisphereLight args={['#fffaf2', '#e6dcff', 1.25]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3.5, 7.5, 5]}
        intensity={1.5}
        color="#fff3e0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      {/* soft fill from the left so the side walls are not grey */}
      <directionalLight position={[-6, 4, 4]} intensity={0.55} color="#ffe9f2" />
      <Shell room={room} />
      <room.decor />
      {room.items.map((it) => (
        <Item key={it.word} item={it} named={named[it.word]} selected={selected === it.word} wrong={wrong === it.word} onPick={onPick} showTag />
      ))}
      <OrbitControls
        makeDefault
        target={[0, 1.3, -1.6]}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minAzimuthAngle={portrait ? -0.75 : -0.6}
        maxAzimuthAngle={portrait ? 0.75 : 0.6}
        minPolarAngle={0.9}
        maxPolarAngle={1.42}
        minDistance={4}
        maxDistance={portrait ? 9.5 : 8.5}
        rotateSpeed={0.6}
      />
    </>
  )
}

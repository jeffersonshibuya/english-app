// The 3D room as a "dollhouse" (diorama): seen from outside, it can be turned, zoomed and moved.
// Walls are one-sided, so a wall between the camera and the room disappears by itself.
import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { Glow, useCanvasTexture, drawPlanks, drawDots, drawTiles } from './helpers'

const W = 10 // room width
const D = 9 // room depth (from the back wall to the open front)
const H = 3.8 // wall height: low, like a dollhouse, so the room is seen from above
const ZC = D / 2 - 4 // floor center (z)

function Shell({ room }) {
  const floor = useCanvasTexture(room.tiles ? drawTiles(...room.floor) : drawPlanks(...room.floor), room.tiles ? [5, 4.5] : [3, 6], `${room.id}f`)
  const wall = useCanvasTexture(drawDots(room.wall, room.wallDot), [5, 2], `${room.id}w`)
  const side = useCanvasTexture(drawDots(room.side, room.wallDot), [4.5, 2], `${room.id}s`)
  const trim = room.trim ?? '#ffffff'
  return (
    <group>
      {/* the base the dollhouse stands on */}
      <mesh position={[0, -0.26, ZC]} receiveShadow>
        <boxGeometry args={[W + 0.6, 0.5, D + 0.6]} />
        <meshStandardMaterial color={room.base ?? '#f3ecff'} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.53, ZC]}>
        <boxGeometry args={[W + 0.9, 0.08, D + 0.9]} />
        <meshStandardMaterial color="#b9a3ea" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, ZC]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={floor} roughness={0.85} />
      </mesh>
      <mesh position={[0, H / 2, -4]} receiveShadow>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial map={wall} roughness={0.95} />
      </mesh>
      <mesh position={[-W / 2, H / 2, ZC]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial map={side} roughness={0.95} />
      </mesh>
      <mesh position={[W / 2, H / 2, ZC]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial map={side} roughness={0.95} />
      </mesh>
      {/* baseboards */}
      <mesh position={[0, 0.08, -3.97]}>
        <boxGeometry args={[W, 0.16, 0.06]} />
        <meshStandardMaterial color={trim} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (W / 2 - 0.03), 0.08, ZC]}>
          <boxGeometry args={[0.06, 0.16, D]} />
          <meshStandardMaterial color={trim} />
        </mesh>
      ))}
      {/* the cut edge on top of the walls (always visible: it outlines the dollhouse) */}
      <mesh position={[0, H, -4.04]} castShadow>
        <boxGeometry args={[W + 0.16, 0.12, 0.16]} />
        <meshStandardMaterial color={trim} roughness={0.6} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={`t${s}`} position={[s * (W / 2 + 0.04), H, ZC]} castShadow>
          <boxGeometry args={[0.16, 0.12, D + 0.08]} />
          <meshStandardMaterial color={trim} roughness={0.6} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`c${s}`} position={[s * (W / 2 + 0.04), H / 2, -4.04]}>
          <boxGeometry args={[0.16, H, 0.16]} />
          <meshStandardMaterial color={trim} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

const tmp = new THREE.Vector3()
const luma = (c) => c.r * 0.299 + c.g * 0.587 + c.b * 0.114

// One object of the room. Not found yet: grey. Found: it turns to its colors with a little pop.
function Item({ item, found, tag, selected, wrong, pulse, onPick }) {
  const ref = useRef()
  const [hover, setHover] = useState(false)
  const paint = useRef({ v: found ? 1 : 0, applied: -1, cache: null, pop: 0, was: found })
  const base = item.pos
  useFrame((st, dt) => {
    const g = ref.current
    if (!g) return
    const P = paint.current
    if (!P.cache) {
      P.cache = []
      g.traverse((o) => {
        const m = o.material
        if (o.isMesh && m?.color && m.opacity !== 0) P.cache.push([m, m.color.clone()])
      })
    }
    if (found && !P.was) P.pop = 1
    P.was = found
    const goal = found ? 1 : 0
    if (P.v !== goal) P.v = goal > P.v ? Math.min(1, P.v + dt / 0.6) : Math.max(0, P.v - dt / 0.3)
    if (P.applied !== P.v) {
      for (const [m, c] of P.cache) {
        const gr = Math.min(1, luma(c) * 0.7 + 0.3)
        m.color.setRGB(gr + (c.r - gr) * P.v, gr + (c.g - gr) * P.v, gr + (c.b - gr) * P.v)
      }
      P.applied = P.v
    }
    P.pop = Math.max(0, P.pop - dt * 1.8)
    const t = st.clock.elapsedTime
    const beat = pulse ? 0.08 + Math.abs(Math.sin(t * 6)) * 0.1 : 0
    const s = (selected ? 1.06 : hover ? 1.04 : 1) + Math.sin(P.pop * Math.PI) * 0.18 + beat
    g.scale.lerp(tmp.set(s, s, s), Math.min(1, dt * 12))
    g.position.y = base[1] + (selected ? Math.abs(Math.sin(t * 5)) * 0.06 : 0) + Math.sin(P.pop * Math.PI) * 0.12
    g.position.x = base[0] + (wrong ? Math.sin(t * 45) * 0.04 : 0)
  })
  const [hw, hh, hd] = item.hit
  return (
    <group ref={ref} position={base} rotation={item.rot} name={`item:${item.word}`}>
      <Glow.Provider value={selected || pulse ? 1 : hover ? 0.55 : 0}>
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
        userData={{ pick: item, size: Math.max(hw, hh, hd) }}
        onClick={(e) => {
          e.stopPropagation()
          if (e.delta > 8) return // it was a drag to look around
          // small things lying on big ones (a pillow on the bed) win over the big one
          const hits = e.intersections.map((h) => h.object.userData).filter((u) => u.pick)
          onPick(hits.reduce((a, b) => (b.size < a.size ? b : a), { pick: item, size: Math.max(hw, hh, hd) }).pick)
        }}
      >
        <boxGeometry args={[hw, hh, hd]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {tag && (
        <Html position={[0, item.hy + hh / 2 + 0.25, 0]} center distanceFactor={12} zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`x3d-tag ${tag === 'shown' ? 'shown' : ''}`}>{tag === 'shown' ? '👀' : '✓'} {item.word}</div>
        </Html>
      )}
    </group>
  )
}

// Where the camera starts (and goes back to with "Ver tudo"): outside, in front, a bit from above,
// far enough that the whole room fits in the part of the screen the word list does not cover.
const NO_INSET = { right: 0, bottom: 0 }
const ROOM_RADIUS = 5.9
function homeView(size, inset, room) {
  const w = Math.max(1, size.width - inset.right)
  const h = Math.max(1, size.height - inset.bottom)
  // the visible part is a window of the full picture (see setViewOffset), so the angles shrink with it
  const tan = Math.tan(THREE.MathUtils.degToRad(45 / 2)) / size.height // matches the Canvas camera fov
  const halfAngle = Math.atan(tan * Math.min(w, h))
  const dist = THREE.MathUtils.clamp(ROOM_RADIUS / Math.sin(halfAngle), 10, 30)
  const dir = new THREE.Vector3(...(room.view ?? [0.35, 0.78, 1])).normalize()
  const target = new THREE.Vector3(0, 0.45, 1.1) // a bit to the front: the near side looks bigger
  return { target, pos: target.clone().addScaledVector(dir, dist) }
}

function CameraRig({ room, resetKey, inset }) {
  const { camera, size, controls } = useThree()
  const fly = useRef(null)
  const touched = useRef(false)
  // Center the picture in the free part of the screen (the list covers the right or the bottom).
  useEffect(() => {
    if (inset.right || inset.bottom) camera.setViewOffset(size.width, size.height, inset.right / 2, inset.bottom / 2, size.width, size.height)
    else camera.clearViewOffset()
    camera.updateProjectionMatrix()
  }, [camera, size, inset.right, inset.bottom])
  // Until the child moves the camera, follow the screen size; "Ver tudo" flies back home.
  useEffect(() => {
    if (touched.current) return
    const home = homeView(size, inset, room)
    camera.position.copy(home.pos)
    camera.lookAt(home.target)
    controls?.target.copy(home.target)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.width, size.height, inset.right, inset.bottom, room.id, controls])
  useEffect(() => {
    if (resetKey) fly.current = homeView(size, inset, room)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey])
  useEffect(() => {
    if (!controls) return
    const stop = () => {
      fly.current = null
      touched.current = true
    }
    controls.addEventListener('start', stop)
    return () => controls.removeEventListener('start', stop)
  }, [controls])
  useFrame((_, dt) => {
    if (!controls) return
    const f = fly.current
    if (f) {
      const k = Math.min(1, dt * 4)
      camera.position.lerp(f.pos, k)
      controls.target.lerp(f.target, k)
      if (camera.position.distanceTo(f.pos) < 0.02) fly.current = null
    }
    // keep the point we look at inside the room
    const t = controls.target
    t.set(THREE.MathUtils.clamp(t.x, -4.2, 4.2), THREE.MathUtils.clamp(t.y, 0.2, 2.6), THREE.MathUtils.clamp(t.z, -3.6, 4.2))
  })
  return null
}

// Test-only helper (VITE_X3D_PROBE builds): screen position of an object, for automated taps.
function Probe() {
  const { scene, camera, size } = useThree()
  useEffect(() => {
    window.__x3d = (word) => {
      const g = scene.getObjectByName(`item:${word}`)
      if (!g) return null
      const p = new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3()).project(camera)
      return { x: (p.x + 1) / 2 * size.width, y: (1 - p.y) / 2 * size.height }
    }
  }, [scene, camera, size])
  return null
}

export default function Scene({ room, colored, tags, selected, wrong, pulse = [], onPick, resetKey, inset = NO_INSET }) {
  return (
    <>
      <color attach="background" args={['#d9ccfa']} />
      <hemisphereLight args={['#fffaf2', '#e6dcff', 1.2]} />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[5, 11, 7]}
        intensity={1.6}
        color="#fff3e0"
        castShadow
        shadow-mapSize={[1536, 1536]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-7, 5, 6]} intensity={0.5} color="#ffe9f2" />
      <Shell room={room} />
      <room.decor />
      {room.items.map((it) => (
        <Item key={it.word} item={it} found={!!colored[it.word]} tag={tags[it.word]} selected={selected === it.word} wrong={wrong === it.word} pulse={pulse.includes(it.word)} onPick={onPick} />
      ))}
      <OrbitControls
        makeDefault
        target={[0, 0.45, 1.1]}
        enableDamping
        dampingFactor={0.08}
        enablePan
        screenSpacePanning
        zoomToCursor
        minPolarAngle={0.25}
        maxPolarAngle={1.38}
        minDistance={2.5}
        maxDistance={32}
        rotateSpeed={0.6}
        zoomSpeed={0.9}
      />
      <CameraRig room={room} resetKey={resetKey} inset={inset} />
      {import.meta.env.VITE_X3D_PROBE && <Probe />}
    </>
  )
}

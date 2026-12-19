// Shared helpers for the 3D rooms (kept apart from the components).
import { createContext, useMemo } from 'react'
import * as THREE from 'three'

// Objects light up a little when the child points at or picks them.
export const Glow = createContext(0)

// Small canvas-drawn textures (wood floor, wallpaper, rug), made once.
export function useCanvasTexture(draw, repeat = [1, 1], key = '') {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    draw(c.getContext('2d'), 256)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(...repeat)
    t.anisotropy = 4
    return t
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
}

export const drawPlanks = (base, line) => (g, s) => {
  g.fillStyle = base
  g.fillRect(0, 0, s, s)
  for (let i = 0; i < 4; i++) {
    g.fillStyle = `rgba(0,0,0,${0.03 + (i % 2) * 0.04})`
    g.fillRect(0, (i * s) / 4, s, s / 4)
    g.fillStyle = line
    g.fillRect(0, (i * s) / 4, s, 3)
    g.fillRect(((i * 97) % s), (i * s) / 4, 3, s / 4)
  }
}

export const drawDots = (base, dot) => (g, s) => {
  g.fillStyle = base
  g.fillRect(0, 0, s, s)
  g.fillStyle = dot
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < 4; x++) {
      g.beginPath()
      g.arc(x * 64 + (y % 2 ? 48 : 16), y * 64 + 32, 5, 0, Math.PI * 2)
      g.fill()
    }
}

export const drawTiles = (base, line) => (g, s) => {
  g.fillStyle = base
  g.fillRect(0, 0, s, s)
  g.fillStyle = line
  for (let i = 0; i <= 4; i++) {
    g.fillRect((i * s) / 4 - 2, 0, 4, s)
    g.fillRect(0, (i * s) / 4 - 2, s, 4)
  }
}

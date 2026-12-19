import { useEffect, useState } from 'react'
import { lookSvg } from '../lib/avatarLook'
import { accessoryLayers, photoMatrix } from './anchors'
import { cachedPhoto, getPhoto, subscribe } from './photoStore'
import './photo.css'

// The player's photo (only on this device) with the chosen hat, glasses or mask fitted to the face.
// No photo on this device: the drawn avatar. `record` shows a photo that is not saved yet (preview).
export function PhotoFace({ profileId, look, className = '', record }) {
  const [stored, setStored] = useState(() => cachedPhoto(profileId))
  useEffect(() => {
    if (record || !profileId) return
    let alive = true
    getPhoto(profileId).then((r) => alive && setStored(r))
    const off = subscribe((id) => id === profileId && getPhoto(id).then((r) => alive && setStored(r)))
    return () => {
      alive = false
      off()
    }
  }, [profileId, record])
  const rec = record ?? stored
  if (!rec?.image) {
    return (
      <span className={`avatar-look ${className}`}>
        <svg viewBox="0 0 100 100" role="img" aria-label="Avatar" dangerouslySetInnerHTML={{ __html: lookSvg(look) }} />
      </span>
    )
  }
  const layers = accessoryLayers(look)
  const m = photoMatrix(rec.landmarks).map((n) => +n.toFixed(4)).join(' ')
  // accessories come only from our own part definitions (see anchors.js); the photo is a data URL
  const overlay = `<g transform="matrix(${m})">${layers.face}</g>${layers.corner}`
  return (
    <span className={`avatar-look avatar-photo ${className}`}>
      <svg viewBox="0 0 100 100" role="img" aria-label="Avatar com foto">
        <defs>
          <clipPath id={`pf-${profileId ?? 'new'}`}>
            <circle cx="50" cy="50" r="50" />
          </clipPath>
        </defs>
        <image href={rec.image} x="0" y="0" width="100" height="100" clipPath={`url(#pf-${profileId ?? 'new'})`} preserveAspectRatio="xMidYMid slice" />
        <g dangerouslySetInnerHTML={{ __html: overlay }} />
      </svg>
    </span>
  )
}

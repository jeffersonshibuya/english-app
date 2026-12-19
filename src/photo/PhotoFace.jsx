import { useEffect, useId, useState } from 'react'
import { lookSvg } from '../lib/avatarLook'
import { accessoryLayers, hatMatrix, photoMatrix } from './anchors'
import { filterById, photoFilterSvg } from './realParts'
import { cachedPhoto, getPhoto, subscribe } from './photoStore'
import './photo.css'

// The player's photo (only on this device) with the chosen hat, glasses or mask fitted to the face.
// No photo on this device: the drawn avatar. `record` shows a photo that is not saved yet (preview).
export function PhotoFace({ profileId, look, className = '', record }) {
  const u = 'pf' + useId().replace(/[^a-zA-Z0-9]/g, '')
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
  // only our own JPEG/PNG data URL may go into the markup
  if (!rec?.image || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(rec.image)) {
    return (
      <span className={`avatar-look ${className}`}>
        <svg viewBox="0 0 100 100" role="img" aria-label="Avatar" dangerouslySetInnerHTML={{ __html: lookSvg(look) }} />
      </span>
    )
  }
  const layers = accessoryLayers(look, u)
  const mat = (m) => `matrix(${m.map((n) => +n.toFixed(4)).join(' ')})`
  const eyes = mat(photoMatrix(rec.landmarks))
  const filter = filterById(rec.filter)
  // accessories come only from our own part definitions (see realParts.js); the photo is a data URL
  const defs = `<clipPath id="${u}c"><circle cx="50" cy="50" r="50"/></clipPath>${photoFilterSvg(filter.id, u)}` +
    `<radialGradient id="${u}v" r="55%"><stop offset=".6" stop-color="#2a1a05" stop-opacity="0"/><stop offset="1" stop-color="#2a1a05" stop-opacity=".55"/></radialGradient>`
  const photo = `<g clip-path="url(#${u}c)"><image href="${rec.image}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"${filter.id === 'none' ? '' : ` filter="url(#${u}pf)"`}/>` +
    (filter.vignette ? `<rect width="100" height="100" fill="url(#${u}v)"/>` : '') + '</g>'
  const overlay =
    `<g transform="${eyes}">${layers.acc}${layers.hatDrawn}</g>` +
    (layers.hat ? `<g transform="${mat(hatMatrix(rec.landmarks, rec.adjust))}">${layers.hat}</g>` : '') +
    layers.corner
  return (
    <span className={`avatar-look avatar-photo ${className}`}>
      <svg viewBox="0 0 100 100" role="img" aria-label="Avatar com foto" dangerouslySetInnerHTML={{ __html: `<defs>${defs}</defs>${photo}${overlay}` }} />
    </span>
  )
}

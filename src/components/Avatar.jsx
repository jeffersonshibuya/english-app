import { decodeLook, isLook, lookSvg } from '../lib/avatarLook'
import { hasPhoto } from '../photo/photoFlag'
import { PhotoFace } from '../photo/PhotoFace'

// An avatar is an emoji, a small picture the family chose (saved as a data URL),
// or a look built in "Monte seu avatar" ('av1:...', drawn as SVG from our own parts).
export const isImage = (a) => typeof a === 'string' && a.startsWith('data:image/')

// expression: 'idle' | 'happy' | 'sad' | 'wow' (drawn looks only).
// animated: breathing + blinking (and a hop / droop / pop for the expressions); off with reduced motion.
// A look with photo=1 shows the player's own photo, kept only on this device (src/photo);
// it needs profileId to find it, and falls back to the drawn look where there is no photo.
export default function Avatar({ value, className = '', expression = 'idle', animated = false, profileId, photo }) {
  if (hasPhoto(value) && (profileId || photo)) return <PhotoFace profileId={profileId} look={value} record={photo ?? undefined} className={className} />
  if (isImage(value)) return <img src={value} alt="" className={`avatar-img ${className}`} />
  if (isLook(value)) {
    // photo=1: the photo avatar (src/photo, kept only on this device) draws itself over these same
    // anchors; when there is no photo on this device we still show the drawn look below.
    const withPhoto = decodeLook(value).photo === "1"
    return (
      <span className={`avatar-look ${animated ? 'anim' : ''} expr-${expression} ${withPhoto ? "has-photo" : ""} ${className}`}>
        {/* lookSvg only uses our own part definitions; unknown ids and bad colors in the saved string are dropped */}
        <svg viewBox="0 0 100 100" role="img" aria-label="Avatar" dangerouslySetInnerHTML={{ __html: lookSvg(value, { expression }) }} />
      </span>
    )
  }
  return <span className={className}>{value}</span>
}

// Shrinks a chosen picture to a square 160px JPEG so it fits in the saved progress.
export function imageToAvatar(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const size = 160
      const c = document.createElement('canvas')
      c.width = c.height = size
      const s = Math.min(img.width, img.height)
      c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.8))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('image'))
    }
    img.src = url
  })
}

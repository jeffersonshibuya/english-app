import { isLook, lookSvg } from '../lib/avatarLook'

// An avatar is an emoji, a small picture the family chose (saved as a data URL),
// or a look built in "Monte seu avatar" ('av1:...', drawn as SVG from our own parts).
export const isImage = (a) => typeof a === 'string' && a.startsWith('data:image/')

export default function Avatar({ value, className = '' }) {
  if (isImage(value)) return <img src={value} alt="" className={`avatar-img ${className}`} />
  if (isLook(value)) {
    return (
      <span className={`avatar-look ${className}`}>
        {/* lookSvg only uses our own part definitions; unknown ids in the saved string are dropped */}
        <svg viewBox="0 0 100 100" role="img" aria-label="Avatar" dangerouslySetInnerHTML={{ __html: lookSvg(value) }} />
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

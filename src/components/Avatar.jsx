// An avatar is an emoji, or a small picture the family chose (saved as a data URL).
export const isImage = (a) => typeof a === 'string' && a.startsWith('data:image/')

export default function Avatar({ value, className = '' }) {
  if (isImage(value)) return <img src={value} alt="" className={`avatar-img ${className}`} />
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

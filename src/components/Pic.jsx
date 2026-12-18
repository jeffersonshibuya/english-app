// Shows an emoji, or a short text (numbers, day names) styled as a picture.
const isText = (v) => /^[\p{L}\p{N} ]+$/u.test(v) && !/\p{Extended_Pictographic}/u.test(v)

export default function Pic({ value, className = 'pic' }) {
  if (isText(value)) return <span className={`${className} pic-text ${value.length > 3 ? 'long' : ''}`}>{value}</span>
  return <span className={className}>{value}</span>
}

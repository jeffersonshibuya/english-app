import { useState } from 'react'
import { PRIZE_EMOJIS } from '../data/prizeEmojis'

// Grid of emojis in groups (tabs). Used for prizes: parents' list and children's requests.
export default function EmojiPicker({ value, onPick, label = 'Figura' }) {
  const [group, setGroup] = useState(() => (PRIZE_EMOJIS.find((g) => g.list.includes(value)) ?? PRIZE_EMOJIS[0]).id)
  const list = PRIZE_EMOJIS.find((g) => g.id === group).list
  return (
    <div className="emoji-picker">
      <div className="emoji-groups" role="tablist" aria-label={label}>
        {PRIZE_EMOJIS.map((g) => (
          <button type="button" key={g.id} role="tab" aria-selected={g.id === group} className={g.id === group ? 'on' : ''} onClick={() => setGroup(g.id)}>
            <span aria-hidden="true">{g.list[0]}</span> {g.label}
          </button>
        ))}
      </div>
      <div className="emoji-grid" role="radiogroup" aria-label={label}>
        {list.map((e) => (
          <button type="button" key={e} role="radio" aria-checked={value === e} className={value === e ? 'on' : ''} onClick={() => onPick(e)}>{e}</button>
        ))}
      </div>
    </div>
  )
}

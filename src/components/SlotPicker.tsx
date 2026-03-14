import type { SlotType } from '../types/schema'
import { getPool } from '../data/wordPools'
import type { Word } from '../data/wordPools'

interface SlotPickerProps {
  slotId: string
  type: SlotType
  value: string
  rhymeSound?: '-ee' | '-ay'
  onChange: (slotId: string, value: string) => void
}

export function SlotPicker({ slotId, type, value, rhymeSound, onChange }: SlotPickerProps) {
  const pool: Word[] = getPool(type, rhymeSound)

  return (
    <select
      value={value}
      onChange={e => onChange(slotId, e.target.value)}
      className="
        inline-block
        mx-0.5 px-1.5 py-0.5
        rounded
        border border-amber-400
        bg-amber-50
        text-amber-900
        font-medium
        text-base
        leading-snug
        cursor-pointer
        appearance-none
        hover:bg-amber-100
        focus:outline-none focus:ring-2 focus:ring-amber-400
        transition-colors
      "
    >
      {pool.map(w => (
        <option key={w.word} value={w.word}>
          {w.word}
        </option>
      ))}
    </select>
  )
}

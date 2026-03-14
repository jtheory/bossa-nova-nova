import type { PronounLabel } from '../types/schema'
import { PRONOUNS } from '../types/schema'

interface PronounSelectorProps {
  label: string
  value: PronounLabel
  onChange: (value: PronounLabel) => void
}

const OPTIONS: PronounLabel[] = ['she', 'he', 'they']

export function PronounSelector({ label, value, onChange }: PronounSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-stone-500 w-20">{label}</span>
      <div className="flex gap-1">
        {OPTIONS.map(p => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`
              px-3 py-1 rounded-full text-sm font-medium border transition-colors
              ${value === p
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white border-stone-300 text-stone-600 hover:border-indigo-400 hover:text-indigo-600'
              }
            `}
          >
            {PRONOUNS[p].nominative}/{PRONOUNS[p].objective}/{PRONOUNS[p].possessive}
          </button>
        ))}
      </div>
    </div>
  )
}

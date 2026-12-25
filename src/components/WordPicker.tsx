import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SLOT_BY_ID } from '../data/slots'
import { MAX_WORD, bareWord, countSyllables, fromTyped, optionsFor } from '../lib/song'
import type { Song } from '../lib/song'
import type { SlotType } from '../types/schema'

const PROMPTS: Record<SlotType, string> = {
  'ADJ': 'What are they like?',
  'ADJ-PHRASE': 'What else are they like?',
  'NOUN:person-A': 'Who are they?',
  'PLACE': 'Where are they from?',
  'VERB:motion': 'How do they go by?',
  'EXCL:appreciation': 'What does everyone say?',
  'ADV:sadly-type': 'How does the other one watch?',
  'ADV:willingly-type': 'How would they give their heart?',
  'NOUN:destination': 'Where are they headed?',
  'VERB:motion-simple': 'How do they move?',
  'NOUN:dance': 'Which dance are they like?',
  'VERB:swing': 'What does the dance do?',
  'ADJ:cool-type': 'How does it feel?',
  'VERB:sway': 'What else does it do?',
  'ADV:gently-type': 'In what way?',
}

interface WordPickerProps {
  slotId: string
  song: Song
  anchor: HTMLElement
  onChange: (slotId: string, value: string) => void
  onKeep: (slotId: string, keep: boolean) => void
  onClose: () => void
}

// Mount with key={slotId} so the typed text resets for each word.
export function WordPicker({ slotId, song, anchor, onChange, onKeep, onClose }: WordPickerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const slot = SLOT_BY_ID[slotId]!
  const value = song.slots[slotId] ?? ''
  const options = optionsFor(slot, song)
  const [typed, setTyped] = useState(() => (options.some(w => w.word === value) ? '' : bareWord(value)))

  // Sit under the word on wide screens; index.css docks it to the bottom on phones.
  useLayoutEffect(() => {
    const place = () => {
      const panel = ref.current
      const parent = panel?.offsetParent
      if (!panel || !parent) return
      const word = anchor.getBoundingClientRect()
      const box = parent.getBoundingClientRect()
      const left = Math.max(0, Math.min(word.left - box.left, box.width - panel.offsetWidth))
      panel.style.setProperty('--x', `${left}px`)
      panel.style.setProperty('--y', `${word.bottom - box.top + 8}px`)
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [anchor, song])

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    if (window.matchMedia('(max-width: 639px)').matches) {
      anchor.scrollIntoView({ block: 'center' })
    } else {
      ref.current?.scrollIntoView({ block: 'nearest' })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      onClose()
      anchor.focus()
    }
    const onDown = (e: PointerEvent) => {
      const target = e.target as Element
      if (!ref.current?.contains(target) && !target.closest('.word')) onClose()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [anchor, onClose])

  function type(text: string) {
    setTyped(text)
    const word = fromTyped(slotId, text)
    if (word) onChange(slotId, word)
  }

  const { syllablesMin: min, syllablesMax: max } = slot
  const count = typed.trim() ? countSyllables(typed) : 0
  const range = min === max ? `${min}` : `${min} to ${max}`
  const offBeat = count > 0 && (count < min || count > max)

  return (
    <div ref={ref} className="picker" role="dialog" aria-label={PROMPTS[slot.type]} tabIndex={-1}>
      <div className="picker-head">
        <p>{PROMPTS[slot.type]}</p>
        <button type="button" className="text-button" onClick={() => { onClose(); anchor.focus() }}>Done</button>
      </div>
      <div className="choices">
        {options.map(w => (
          <button
            key={w.word}
            type="button"
            aria-pressed={w.word === value}
            onClick={() => { setTyped(''); onChange(slotId, w.word) }}
          >
            {bareWord(w.word)}
          </button>
        ))}
      </div>
      <form onSubmit={e => { e.preventDefault(); onClose(); anchor.focus() }}>
        <label htmlFor="own-word">Or write your own</label>
        <input
          id="own-word"
          value={typed}
          maxLength={MAX_WORD}
          autoComplete="off"
          onChange={e => type(e.target.value)}
        />
        <p className="hint" role="status">
          {offBeat
            ? `That sounds like ${count} syllable${count === 1 ? '' : 's'}. The tune has room for ${range}, so try singing it.`
            : `Fits best with ${range} syllable${max === 1 ? '' : 's'}.`}
        </p>
      </form>
      <label className="keep">
        <input
          type="checkbox"
          checked={song.kept.includes(slotId)}
          onChange={e => onKeep(slotId, e.target.checked)}
        />
        Keep this word when I shuffle
      </label>
    </div>
  )
}

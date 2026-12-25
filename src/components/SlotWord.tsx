interface SlotWordProps {
  slotId: string
  text: string
  start?: boolean // begins a sentence
  editing: boolean
  kept: boolean
  onEdit?: (slotId: string, el: HTMLElement) => void
}

export function SlotWord({ slotId, text, start, editing, kept, onEdit }: SlotWordProps) {
  const shown = start ? text.charAt(0).toUpperCase() + text.slice(1) : text
  if (!onEdit) return <>{shown}</>
  return (
    <button
      type="button"
      className={`word${kept ? ' word-kept' : ''}${editing ? ' word-editing' : ''}`}
      aria-haspopup="dialog"
      aria-expanded={editing}
      onClick={e => onEdit(slotId, e.currentTarget)}
    >
      {shown}
    </button>
  )
}

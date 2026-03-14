import { ChordDiagram } from './ChordDiagram'
import type { ChordVoicing } from './ChordDiagram'

interface ChordedTokenProps {
  chord?: ChordVoicing
  children: React.ReactNode
}

// Each token is a small inline-block with two rows:
//   top row: chord diagram (or empty space of fixed height)
//   bottom row: the lyric content
// Fixed chord-row height means all tokens in a line share the same top,
// keeping the lyric baseline consistent.

const CHORD_HEIGHT = 108  // px — matches width=90 at 3 frets aspect ratio

export function ChordedToken({ chord, children }: ChordedTokenProps) {
  return (
    <span className="inline-flex flex-col items-start align-bottom">
      <span
        className="flex items-end"
        style={{ height: CHORD_HEIGHT, minWidth: chord ? 90 : 0 }}
      >
        {chord && <ChordDiagram voicing={chord} width={90} />}
      </span>
      <span className="leading-normal">{children}</span>
    </span>
  )
}

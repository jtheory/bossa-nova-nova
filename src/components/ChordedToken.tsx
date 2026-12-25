import { ChordDiagram } from './ChordDiagram'
import type { ChordVoicing } from './ChordDiagram'

export type ChordView = 'names' | 'shapes' | 'off'

interface ChordedTokenProps {
  chord: ChordVoicing
  view: ChordView
  children?: React.ReactNode // omitted for a chord held after the last word
}

const DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹'

// Chord names use Unicode superscripts so svguitar can draw them. Web fonts
// render "⁶⁄₉" badly, so on the lyric line use real superscript text instead.
function ChordName({ name }: { name: string }) {
  const parts = name.replace('⁶⁄₉', '⁶/⁹').split(/([⁰¹²³⁴-⁹]+(?:\/[⁰¹²³⁴-⁹]+)?)/)
  return <>{parts.map((part, i) => i % 2
    ? <sup key={i}>{part.replace(/[^/]/g, d => String(DIGITS.indexOf(d)))}</sup>
    : part)}</>
}

// Each token reserves its own height for the chord above it, so a line can wrap
// anywhere without chords landing on the lyrics. Sizes live in index.css.
export function ChordedToken({ chord, view, children }: ChordedTokenProps) {
  const blank = children == null
  if (view === 'off') return blank ? null : <>{children}</>

  return (
    <span className={`token${blank ? ' token-blank' : ''}`}>
      <span className="chord">
        {view === 'names' ? <ChordName name={chord.name} /> : <ChordDiagram voicing={chord} width={90} />}
      </span>
      {children ?? '\u00A0'}
    </span>
  )
}

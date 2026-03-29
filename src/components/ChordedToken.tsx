import { ChordDiagram } from './ChordDiagram'
import type { ChordVoicing } from './ChordDiagram'

interface ChordedTokenProps {
  chord?: ChordVoicing
  children?: React.ReactNode
}

// Chord height in px — used here and exported for line containers to set paddingTop.
export const CHORD_HEIGHT = 108

// The SVG from svguitar has ~18px of internal left padding before the fretboard grid.
// We shift the chord left by that amount so the grid's left edge aligns with the word.
const SVG_PADDING = 18
const CHORD_LEFT_OFFSET = -SVG_PADDING

// Chord display width in px.
const CHORD_WIDTH = 90

// The fretboard grid occupies SVG_PADDING...(CHORD_WIDTH - SVG_PADDING) within the SVG,
// i.e. 18px–72px.  For a chorded word, the SVG is shifted left by SVG_PADDING so the grid
// aligns with the word.  That means the grid's right edge sits at:
//     word_left + (CHORD_WIDTH - 2*SVG_PADDING) = word_left + 54px
//
// A blank (interlude) token follows immediately after the word.  Its SVG is NOT shifted
// (left: 0), so its grid's left edge = blank_left + SVG_PADDING.  For clearance we need:
//     blank_left + SVG_PADDING  >  word_left + 54  +  GAP
//     ⇒  paddingLeft  >  54 - word_width - SVG_PADDING + GAP  =  36 - word_width + GAP
//
// The shortest preceding word is "see" ≈ 28px, giving margin > 8 + GAP.
// We use marginLeft instead of paddingLeft because the chord SVG is absolutely
// positioned relative to the padding box — padding doesn't move it, margin does.
// 16px provides an ~8px grid gap for "see"-width words (28px), which is
// the tightest case.  This keeps A3-L4 (the widest line) under ~698px,
// fitting both US Letter and A4 printable areas at 0.5″ margins.
const BLANK_MARGIN_LEFT = 16

export function ChordedToken({ chord, children }: ChordedTokenProps) {
  const isBlank = children == null

  const chordLeft = isBlank ? 0 : CHORD_LEFT_OFFSET
  const blankStyle = isBlank && chord ? { marginLeft: BLANK_MARGIN_LEFT, minWidth: CHORD_WIDTH } : undefined

  return (
    <span
      className="relative inline-block"
      style={blankStyle}
    >
      {chord && (
        <span className="absolute" style={{ bottom: '100%', left: chordLeft }}>
          <ChordDiagram voicing={chord} width={CHORD_WIDTH} />
        </span>
      )}
      <span className="leading-normal">{children ?? '\u00A0'}</span>
    </span>
  )
}

import type { ChordVoicing } from '../components/ChordDiagram'

// A chord change anchored to a position in the lyric.
// slotId: chord floats above the current value of that slot
// fixed:  chord floats above a specific fixed word in the template
// interlude: chord shown after the last token on a line (no lyric anchor)
export type ChordAnchor =
  | { type: 'slot';       slotId: string }
  | { type: 'fixed';      text: string; index?: number }  // index: 0-based occurrence (default 0)
  | { type: 'interlude';  index?: number }                 // index: for multiple interludes on a line
  // pronoun anchors: chord floats above the rendered pronoun token
  | { type: 'pronoun-A-nom' }
  | { type: 'pronoun-A-obj' }
  | { type: 'pronoun-B-nom' }
  | { type: 'pronoun-B-obj' }

export interface ChordChange {
  anchor: ChordAnchor
  chord: ChordVoicing
}

// A map from section+line to the chord changes on that line.
// Key format: "A1" | "A2" | "A3" | "B" + line number, e.g. "A-L1", "B-L3"
export type ChordMap = Record<string, ChordChange[]>

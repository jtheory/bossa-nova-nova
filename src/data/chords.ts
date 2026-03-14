import type { ChordVoicing } from '../components/ChordDiagram'
import type { ChordMap } from '../types/chordMap'

// Unicode helpers used in chord names:
//   ♭ = U+266D  flat sign
//   ♯ = U+266F  sharp sign
//   ⁶ = U+2076  superscript 6
//   ⁷ = U+2077  superscript 7
//   ⁸ = U+2078  superscript 8
//   ⁹ = U+2079  superscript 9
//   ⁄ = U+2044  fraction slash
//   ₉ = U+2085  subscript 9 (used in 6⁄9)

// All voicings use startFret: 3 so the shifting chord form reads clearly
// as a family of shapes moving up/down the neck.
//
// String order: low E → high e (6 strings)
// Fret numbers are absolute. startFret controls the display window.
// Finger labels: T=thumb 1=index 2=middle 3=ring 4=pinky

// Named references for use in the chord map below
const Db69Ab: ChordVoicing = {
  name: 'D♭⁶⁄₉/A♭',
  strings:  [ 4,  'x',   3,   3,   4,  'x'],
  fingers:  ['2',  null, '1', '1', '4', null],
  startFret: 3,
}
const Eb9Bb: ChordVoicing = {
  name: 'E♭⁹/B♭',
  strings:  [ 6,  'x',   5,   6,   6,  'x'],
  fingers:  ['2',  null, '1', '3', '4', null],
  startFret: 4,
}
const Ebm9Bb: ChordVoicing = {
  name: 'E♭m⁹/B♭',
  strings:  [ 6,  'x',   4,   6,   6,  'x'],
  fingers:  ['2',  null, '1', '3', '4', null],
  startFret: 4,
}
const D9A: ChordVoicing = {
  name: 'D⁹/A',
  strings:  [ 5,  'x',   4,   5,   5,  'x'],
  fingers:  ['2',  null, '1', '3', '4', null],
  startFret: 4,
}
const D69A: ChordVoicing = {
  name: 'D⁶⁄₉/A',
  strings:  [ 5,  'x',   4,   4,   5,  'x'],
  fingers:  ['2',  null, '1', '1', '4', null],
  startFret: 3,
}

// Final "see" voicing — same shape as Db69Ab but all 6 strings voiced
const Db69Ab_full: ChordVoicing = {
  name: 'D♭⁶⁄₉/A♭',
  //          E    A    D    G    B    e
  strings:  [ 4,   4,   3,   3,   4,   4],
  fingers:  ['2', '3', '1', '1', '4', '4'],
  startFret: 3,
}

// A2-only variants for line 3
const Ab13sus4: ChordVoicing = {
  name: 'A♭¹³(sus4)',
  //          E    A     D    G    B    e
  strings:  [ 4,  'x',   4,   6,   6,  'x'],
  fingers:  ['1',  null, '1', '3', '4', null],
  startFret: 4,
}
const Ab13: ChordVoicing = {
  name: 'A♭¹³',
  //          E    A     D    G    B    e
  strings:  [ 4,  'x',   4,   5,   6,  'x'],
  fingers:  ['1',  null, '1', '3', '4', null],
  startFret: 4,
}

// ── B section voicings ────────────────────────────────────────────────────

const A6: ChordVoicing = {
  name: 'A⁶',
  //          E    A     D    G    B    e
  strings:  [ 5,  'x',   4,   6,   5,  'x'],
  fingers:  ['2',  null, '1', '4', '3', null],
  startFret: 4,
}
const G7: ChordVoicing = {
  name: 'G⁷',
  //          E    A     D    G    B    e
  strings:  [ 3,  'x',   3,   4,   6,  'x'],
  fingers:  ['1',  null, '1', '2', '4', null],
  startFret: 3,
  frets: 4,
}
const Dm7: ChordVoicing = {
  name: 'Dm⁷',
  //          E    A     D    G    B    e
  strings:  ['x',  5,    7,   5,   6,  'x'],
  fingers:  [ null,'1',  '3', '1', '2', null],
  startFret: 5,
}
const Bb7: ChordVoicing = {
  name: 'B♭⁷',
  //          E    A     D    G    B    e
  strings:  [ 6,  'x',   6,   7,   6,  'x'],
  fingers:  ['1',  null, '1', '3', '2', null],
  startFret: 6,
}
const Ebm7: ChordVoicing = {
  name: 'E♭m⁷',
  //          E    A     D    G    B    e
  strings:  ['x',  6,    8,   6,   7,  'x'],
  fingers:  [ null,'1',  '3', '1', '2', null],
  startFret: 6,
}
const B7: ChordVoicing = {
  name: 'B⁷',
  //          E    A     D    G    B    e
  strings:  [ 7,  'x',   7,   8,   7,  'x'],
  fingers:  ['1',  null, '1', '3', '2', null],
  startFret: 7,
}
const Fm7: ChordVoicing = {
  name: 'Fm⁷',
  //          E    A     D    G    B    e
  strings:  ['x',  8,   10,   8,   9,  'x'],
  fingers:  [ null,'1',  '3', '1', '2', null],
  startFret: 8,
}
const Ab7: ChordVoicing = {
  name: 'A♭⁷',
  //          E    A     D    G    B    e
  strings:  [ 4,  'x',   4,   5,   4,  'x'],
  fingers:  ['1',  null, '1', '3', '2', null],
  startFret: 4,
}

// All unique voicings for the reference panel, in song order
export const BOSSA_CHORDS: ChordVoicing[] = [Db69Ab, Eb9Bb, Ebm9Bb, Ab13sus4, Ab13, D9A, D69A, Db69Ab_full]
export const B_CHORDS: ChordVoicing[] = [A6, G7, Dm7, Bb7, Ebm7, B7, Fm7, Ab7]

// ── Chord map ─────────────────────────────────────────────────────────────
// Keys: "A-L1", "A-L2", "A-L3", "B-L1" … etc.
// The A section pattern is identical for A1, A2, A3 — applied at render time.
// B section: TBD (placeholders).

// L1/L2 for A1 and A3 — chord on first adj, chord on person-A noun
const A_L1: ChordMap['A-L1'] = [
  { anchor: { type: 'slot', slotId: 'A-L1-adj1' }, chord: Db69Ab },
]
const A_L2: ChordMap['A-L2'] = [
  { anchor: { type: 'slot', slotId: 'A-L2-noun' }, chord: Eb9Bb },
]

// L1/L2 for A2 — same chord positions, different slot IDs
const A2_L1: ChordMap['A-L1'] = [
  { anchor: { type: 'fixed', text: 'When' }, chord: Db69Ab },
]
const A2_L2: ChordMap['A-L2'] = [
  { anchor: { type: 'slot', slotId: 'A2-L2-verb1' }, chord: Eb9Bb },
]

// L3 variant used by A1 and A3
const A_L3_default: ChordMap['A-L3'] = [
  { anchor: { type: 'fixed', text: 'when' },         chord: Ebm9Bb },
  { anchor: { type: 'fixed', text: 'one' },          chord: D9A },
  { anchor: { type: 'slot',  slotId: 'A-L3-excl' }, chord: Db69Ab },
  { anchor: { type: 'interlude' },                    chord: D69A },
]

// L3 variant used only by A2 ("he smiles" lyric, A♭¹³ variants)
const A_L3_A2: ChordMap['A-L3'] = [
  { anchor: { type: 'fixed', text: 'when' },   chord: Ab13sus4 },
  { anchor: { type: 'fixed', text: 'smiles' }, chord: Ab13 },
  { anchor: { type: 'fixed', text: 'see' },    chord: Db69Ab },
  { anchor: { type: 'interlude' },              chord: D69A },
]

// L3 variant used only by A3 ("he smiles" lyric, default voicings)
const A_L3_A3: ChordMap['A-L3'] = [
  { anchor: { type: 'fixed', text: 'when' },   chord: Ebm9Bb },
  { anchor: { type: 'fixed', text: 'smiles' }, chord: D9A },
  { anchor: { type: 'fixed', text: 'see' },    chord: Db69Ab },
  { anchor: { type: 'interlude' },              chord: D69A },
]

// A3-L4: "[A-nom] just doesn't see, no [A-nom] just doesn't see, [A-nom] just doesn't see"
// see(0) → Db69Ab + interlude(0) D69A
// see(1) → Db69Ab + interlude(1) D69A
// see(2) → Db69Ab_full (final resolution, no interlude)
const A3_L4: ChordMap['A-L4'] = [
  { anchor: { type: 'fixed',     text: 'see', index: 0 }, chord: Db69Ab },
  { anchor: { type: 'interlude', index: 0 },               chord: D69A },
  { anchor: { type: 'fixed',     text: 'see', index: 1 }, chord: Db69Ab },
  { anchor: { type: 'interlude', index: 1 },               chord: D69A },
  { anchor: { type: 'fixed',     text: 'see', index: 2 }, chord: Db69Ab_full },
]

export const A_CHORD_MAP: ChordMap  = { 'A-L1': A_L1,  'A-L2': A_L2,  'A-L3': A_L3_default }
export const A2_CHORD_MAP: ChordMap = { 'A-L1': A2_L1, 'A-L2': A2_L2, 'A-L3': A_L3_A2 }
export const A3_CHORD_MAP: ChordMap = { 'A-L1': A_L1,  'A-L2': A_L2,  'A-L3': A_L3_A3, 'A-L4': A3_L4 }

export const B_CHORD_MAP: ChordMap = {
  // "Oh, but he watches so sadly"
  'B-L1': [
    { anchor: { type: 'fixed', text: 'Oh' },                    chord: A6 },
    { anchor: { type: 'slot',  slotId: 'B-L1-adv' },           chord: G7 },
  ],
  // "How can he tell her he loves her"
  'B-L2': [
    { anchor: { type: 'fixed', text: 'How' },                   chord: Dm7 },
    { anchor: { type: 'fixed', text: 'loves' },                 chord: Bb7 },
  ],
  // "Yes, he would give his heart gladly"
  'B-L3': [
    { anchor: { type: 'fixed', text: 'Yes' },                   chord: Ebm7 },
    { anchor: { type: 'slot',  slotId: 'B-L3-adv' },           chord: B7 },
  ],
  // "But each day, when she walks to the sea"
  'B-L4': [
    { anchor: { type: 'fixed', text: 'day' },                   chord: Fm7 },
    { anchor: { type: 'slot',  slotId: 'B-L4-destination' },   chord: Bb7 },
  ],
  // "[A-nom] looks straight ahead, not at [A-nom]"
  'B-L5': [
    { anchor: { type: 'fixed',         text: 'looks' },         chord: Ab7 },
    { anchor: { type: 'pronoun-A-nom' },                         chord: Ebm7 },
  ],
}

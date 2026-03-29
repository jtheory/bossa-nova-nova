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

// ── Chord maps ────────────────────────────────────────────────────────────
// Each A section has its own fully explicit chord map.

// A1: "[adj] and [adj] and [phrase] / The [noun] from [place] goes [verb]
//      And when [A-nom] passes, each one [A-nom] passes goes, [excl]"
export const A1_CHORD_MAP: ChordMap = {
  'A-L1': [
    { anchor: { type: 'slot', slotId: 'A-L1-adj1' }, chord: Db69Ab },
  ],
  'A-L2': [
    { anchor: { type: 'slot', slotId: 'A-L2-noun' }, chord: Eb9Bb },
  ],
  'A-L3': [
    { anchor: { type: 'fixed', text: 'when' },         chord: Ebm9Bb },
    { anchor: { type: 'fixed', text: 'one' },          chord: D9A },
    { anchor: { type: 'slot',  slotId: 'A-L3-excl' }, chord: Db69Ab },
    { anchor: { type: 'interlude' },                    chord: D69A },
  ],
}

// A2: "When [A-nom] [verb], [A-nom]'s like a [dance] / That [verb] so [adj] and [verb] so [adv]
//      That when [A-nom] passes, each one [A-nom] passes goes, [excl]"
export const A2_CHORD_MAP: ChordMap = {
  'A-L1': [
    { anchor: { type: 'fixed', text: 'When' }, chord: Db69Ab },
  ],
  'A-L2': [
    { anchor: { type: 'slot', slotId: 'A2-L2-verb1' }, chord: Eb9Bb },
  ],
  'A-L3': [
    { anchor: { type: 'fixed', text: 'when' },         chord: Ab13sus4 },
    { anchor: { type: 'fixed', text: 'one' },          chord: Ab13 },
    { anchor: { type: 'slot',  slotId: 'A-L3-excl' }, chord: Db69Ab },
    { anchor: { type: 'interlude' },                    chord: D69A },
  ],
}

// A3: "[adj] and [adj] and [phrase] / The [noun] from [place] goes [verb]
//      And when [A-nom] passes, [B-nom] smiles, but [A-nom] doesn't see
//      [A-nom] just doesn't see, no [A-nom] just doesn't see, [A-nom] just doesn't see"
export const A3_CHORD_MAP: ChordMap = {
  'A-L1': [
    { anchor: { type: 'slot', slotId: 'A-L1-adj1' }, chord: Db69Ab },
  ],
  'A-L2': [
    { anchor: { type: 'slot', slotId: 'A-L2-noun' }, chord: Eb9Bb },
  ],
  'A-L3': [
    { anchor: { type: 'fixed', text: 'when' },   chord: Ebm9Bb },
    { anchor: { type: 'fixed', text: 'smiles' }, chord: D9A },
    { anchor: { type: 'fixed', text: 'see' },    chord: Db69Ab },
    { anchor: { type: 'interlude' },              chord: D69A },
  ],
  // see(0) → Db69Ab + interlude D69A, see(1) → Db69Ab + interlude D69A, see(2) → Db69Ab_full
  'A-L4': [
    { anchor: { type: 'fixed',     text: 'see', index: 0 }, chord: Db69Ab },
    { anchor: { type: 'interlude', index: 0 },               chord: D69A },
    { anchor: { type: 'fixed',     text: 'see', index: 1 }, chord: Db69Ab },
    { anchor: { type: 'interlude', index: 1 },               chord: D69A },
    { anchor: { type: 'interlude', index: 2 },               chord: Db69Ab_full },
  ],
}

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
  // "[A-nom] looks straight ahead, not at [B-nom]"
  'B-L5': [
    { anchor: { type: 'fixed',         text: 'looks' },         chord: Ab7 },
    { anchor: { type: 'pronoun-B-nom' },                         chord: Ebm7 },
  ],
}

import type { Slot } from '../types/schema'

// All slots across the AABA structure, keyed by id.
// A section slots (A1/A2/A3 share the same slot definitions — variations
// are handled at render time, not in the schema).
// Line numbers are within each section.

export const SLOTS: Slot[] = [
  // ── A section, line 1 ─────────────────────────────────────────────────
  {
    id: 'A-L1-adj1',
    section: 'A',
    line: 1,
    position: 1,
    type: 'ADJ',
    syllablesMin: 1,
    syllablesMax: 2,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A-L1-adj2',
    section: 'A',
    line: 1,
    position: 2,
    type: 'ADJ',
    syllablesMin: 1,
    syllablesMax: 2,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A-L1-adj3',
    section: 'A',
    line: 1,
    position: 3,
    type: 'ADJ',
    syllablesMin: 1,
    syllablesMax: 2,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A-L1-phrase',
    section: 'A',
    line: 1,
    position: 4,
    type: 'ADJ-PHRASE',
    syllablesMin: 1,
    syllablesMax: 3,
    stressPosition: 'first',
    rhymeGroup: null,
    rhymeRole: null,
    notes: 'e.g. "always laughing", "kind of angry"',
  },

  // ── A section, line 2 ─────────────────────────────────────────────────
  {
    id: 'A-L2-noun',
    section: 'A',
    line: 2,
    position: 1,
    type: 'NOUN:person-A',
    syllablesMin: 1,
    syllablesMax: 3,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
    notes: 'e.g. girl, boy, kid, one, soul',
  },
  {
    id: 'A-L2-place',
    section: 'A',
    line: 2,
    position: 2,
    type: 'PLACE',
    syllablesMin: 3,
    syllablesMax: 5,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
    notes: 'Place name that scans naturally in the line',
  },
  {
    id: 'A-L2-verb',
    section: 'A',
    line: 2,
    position: 3,
    type: 'VERB:motion',
    syllablesMin: 2,
    syllablesMax: 3,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
    notes: 'e.g. walking, wandering, drifting, floating',
  },

  // ── A section, line 3 ─────────────────────────────────────────────────
  {
    id: 'A-L3-excl',
    section: 'A',
    line: 3,
    position: 1,
    type: 'EXCL:appreciation',
    syllablesMin: 1,
    syllablesMax: 2,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
    notes: 'Used in A1 ending only; A2/A3 use fixed pronoun text',
  },

  // ── B section, line 1 ─────────────────────────────────────────────────
  {
    id: 'B-L1-adv',
    section: 'B',
    line: 1,
    position: 1,
    type: 'ADV:sadly-type',
    syllablesMin: 2,
    syllablesMax: 3,
    stressPosition: 'first',
    rhymeGroup: 'alpha',
    rhymeRole: 'anchor',
    notes: 'e.g. sadly, quietly, wistfully — sets the rhyme for B-L3',
  },

  // ── B section, line 3 ─────────────────────────────────────────────────
  {
    id: 'B-L3-adv',
    section: 'B',
    line: 3,
    position: 1,
    type: 'ADV:willingly-type',
    syllablesMin: 2,
    syllablesMax: 3,
    stressPosition: 'first',
    rhymeGroup: 'alpha',
    rhymeRole: 'constrained',
    notes: 'Must rhyme with B-L1-adv; e.g. gladly, quickly, fully',
  },

  // ── B section, line 4 ─────────────────────────────────────────────────
  {
    id: 'B-L4-destination',
    section: 'B',
    line: 4,
    position: 1,
    type: 'NOUN:destination',
    syllablesMin: 1,
    syllablesMax: 3,
    stressPosition: 'any',
    rhymeGroup: 'beta',
    rhymeRole: 'anchor',
    notes: 'Pool keyed to Person B objective pronoun rhyme sound (-ee or -ay)',
  },
]

// Convenience lookup by id
export const SLOT_BY_ID: Record<string, Slot> = Object.fromEntries(
  SLOTS.map((s) => [s.id, s])
)

// Slots grouped by rhyme group (excludes nulls)
export const SLOTS_BY_RHYME_GROUP: Record<string, Slot[]> = SLOTS.reduce(
  (acc, slot) => {
    if (slot.rhymeGroup) {
      acc[slot.rhymeGroup] ??= []
      acc[slot.rhymeGroup]!.push(slot)
    }
    return acc
  },
  {} as Record<string, Slot[]>
)

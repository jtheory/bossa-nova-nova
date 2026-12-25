import type { Slot } from '../types/schema'

// All slots across the AABA structure, keyed by id.
// A1 and A3 share slots, so changing a word in one changes both. A2 has its
// own slots for lines 1–2.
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
    id: 'A-L1-phrase',
    section: 'A',
    line: 1,
    position: 4,
    type: 'ADJ-PHRASE',
    syllablesMin: 3,
    syllablesMax: 4,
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
    notes: 'Shared by the A1 and A2 endings; A3 uses fixed pronoun text',
  },

  // ── A2 lines 1–2 ──────────────────────────────────────────────────────
  {
    id: 'A2-L1-verb',
    section: 'A',
    line: 1,
    position: 1,
    type: 'VERB:motion-simple',
    syllablesMin: 1,
    syllablesMax: 1,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A2-L1-dance',
    section: 'A',
    line: 1,
    position: 2,
    type: 'NOUN:dance',
    syllablesMin: 1,
    syllablesMax: 3,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A2-L2-verb1',
    section: 'A',
    line: 2,
    position: 1,
    type: 'VERB:swing',
    syllablesMin: 1,
    syllablesMax: 1,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A2-L2-adj',
    section: 'A',
    line: 2,
    position: 2,
    type: 'ADJ:cool-type',
    syllablesMin: 1,
    syllablesMax: 1,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A2-L2-verb2',
    section: 'A',
    line: 2,
    position: 3,
    type: 'VERB:sway',
    syllablesMin: 1,
    syllablesMax: 1,
    stressPosition: 'any',
    rhymeGroup: null,
    rhymeRole: null,
  },
  {
    id: 'A2-L2-adv',
    section: 'A',
    line: 2,
    position: 4,
    type: 'ADV:gently-type',
    syllablesMin: 2,
    syllablesMax: 3,
    stressPosition: 'first',
    rhymeGroup: null,
    rhymeRole: null,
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

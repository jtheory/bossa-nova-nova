// Slot types matching TEMPLATE.md
export type SlotType =
  | 'ADJ'
  | 'ADJ-PHRASE'
  | 'NOUN:person-A'
  | 'PLACE'
  | 'VERB:motion'
  | 'EXCL:appreciation'
  | 'ADV:sadly-type'
  | 'ADV:willingly-type'
  | 'NOUN:destination'
  // A2-specific
  | 'VERB:motion-simple'
  | 'NOUN:dance'
  | 'VERB:swing'
  | 'VERB:sway'
  | 'ADJ:cool-type'
  | 'ADV:gently-type'

export type StressPosition = 'first' | 'last' | 'any'

export type RhymeRole = 'anchor' | 'constrained' | null

export type Section = 'A' | 'B'

export interface Slot {
  id: string
  section: Section
  line: number          // 1-indexed line within the section
  position: number      // 1-indexed slot within the line
  type: SlotType
  syllablesMin: number
  syllablesMax: number
  stressPosition: StressPosition
  rhymeGroup: string | null   // e.g. 'alpha', 'beta'
  rhymeRole: RhymeRole
  notes?: string
}

// Pronoun sets for Person A and Person B
export type PronounLabel = 'he' | 'she' | 'they'

export interface PronounSet {
  nominative: string    // he / she / they
  objective: string     // him / her / them
  possessive: string    // his / her / their
}

export const PRONOUNS: Record<PronounLabel, PronounSet> = {
  he:   { nominative: 'he',   objective: 'him',  possessive: 'his'   },
  she:  { nominative: 'she',  objective: 'her',  possessive: 'her'   },
  they: { nominative: 'they', objective: 'them', possessive: 'their' },
}

// The rhyme sound required for NOUN:destination, keyed to Person B's objective pronoun
export const DESTINATION_RHYME_SOUND: Record<string, string> = {
  him:  '-ee',
  her:  '-ee',
  them: '-ay',
}

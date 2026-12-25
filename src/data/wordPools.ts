import type { SlotType } from '../types/schema'

export interface Word {
  word: string
  syllables: number
  stressPosition: 'first' | 'last' | 'any'
  rhyme?: string // words rhyme when this matches (rhyme group alpha only)
}

export type WordPool = Record<SlotType, Word[]>

// ── ADJ ───────────────────────────────────────────────────────────────────
// Physical & personality descriptors, 1–2 syllables
// 1-syllable words include trailing " and" so the meter works either way:
//   [tall and] [short and] [kind of dreamy]
//   [tender]   [vibrant]   [kind of dreamy]
const ADJ: Word[] = [
  { word: 'tall and',   syllables: 1, stressPosition: 'any' },
  { word: 'short and',  syllables: 1, stressPosition: 'any' },
  { word: 'bright and', syllables: 1, stressPosition: 'any' },
  { word: 'bold and',   syllables: 1, stressPosition: 'any' },
  { word: 'calm and',   syllables: 1, stressPosition: 'any' },
  { word: 'warm and',   syllables: 1, stressPosition: 'any' },
  { word: 'cool and',   syllables: 1, stressPosition: 'any' },
  { word: 'kind and',   syllables: 1, stressPosition: 'any' },
  { word: 'soft and',   syllables: 1, stressPosition: 'any' },
  { word: 'sharp and',  syllables: 1, stressPosition: 'any' },
  { word: 'sweet and',  syllables: 1, stressPosition: 'any' },
  { word: 'proud and',  syllables: 1, stressPosition: 'any' },
  { word: 'fierce and', syllables: 1, stressPosition: 'any' },
  { word: 'wise and',   syllables: 1, stressPosition: 'any' },
  { word: 'free and',   syllables: 1, stressPosition: 'any' },
  { word: 'gentle',     syllables: 2, stressPosition: 'first' },
  { word: 'golden',     syllables: 2, stressPosition: 'first' },
  { word: 'lovely',     syllables: 2, stressPosition: 'first' },
  { word: 'graceful',   syllables: 2, stressPosition: 'first' },
  { word: 'vibrant',    syllables: 2, stressPosition: 'first' },
  { word: 'tender',     syllables: 2, stressPosition: 'first' },
  { word: 'playful',    syllables: 2, stressPosition: 'first' },
  { word: 'witty',      syllables: 2, stressPosition: 'first' },
  { word: 'quiet',      syllables: 2, stressPosition: 'first' },
]

// ── ADJ-PHRASE ────────────────────────────────────────────────────────────
// Short phrases for line 1, slot 4; stress on first beat
const ADJ_PHRASE: Word[] = [
  { word: 'always laughing',  syllables: 4, stressPosition: 'first' },
  { word: 'always glowing',   syllables: 4, stressPosition: 'first' },
  { word: 'never hurried',    syllables: 4, stressPosition: 'first' },
  { word: 'kind of dreamy',   syllables: 4, stressPosition: 'first' },
  { word: 'lost in thought',  syllables: 3, stressPosition: 'first' },
  { word: 'full of fire',     syllables: 3, stressPosition: 'first' },
  { word: 'soft and easy',    syllables: 4, stressPosition: 'first' },
  { word: 'bright with joy',  syllables: 3, stressPosition: 'first' },
  { word: 'hard to read',     syllables: 3, stressPosition: 'first' },
  { word: 'made of light',    syllables: 3, stressPosition: 'first' },
  { word: 'walking tall',     syllables: 3, stressPosition: 'first' },
  { word: 'kind of bold',     syllables: 3, stressPosition: 'first' },
]

// ── NOUN:person-A ─────────────────────────────────────────────────────────
// Nouns for the observed person
const NOUN_PERSON_A: Word[] = [
  { word: 'girl',    syllables: 1, stressPosition: 'any' },
  { word: 'boy',     syllables: 1, stressPosition: 'any' },
  { word: 'kid',     syllables: 1, stressPosition: 'any' },
  { word: 'one',     syllables: 1, stressPosition: 'any' },
  { word: 'soul',    syllables: 1, stressPosition: 'any' },
  { word: 'heart',   syllables: 1, stressPosition: 'any' },
  { word: 'star',    syllables: 1, stressPosition: 'any' },
  { word: 'friend',  syllables: 1, stressPosition: 'any' },
  { word: 'stranger',syllables: 2, stressPosition: 'first' },
  { word: 'person',  syllables: 2, stressPosition: 'first' },
]

// ── PLACE ─────────────────────────────────────────────────────────────────
// 3–5 syllable place names that scan naturally
const PLACE: Word[] = [
  { word: 'Ipanema',       syllables: 4, stressPosition: 'any' },
  { word: 'Copacabana',    syllables: 5, stressPosition: 'any' },
  { word: 'Malibu',        syllables: 3, stressPosition: 'first' },
  { word: 'Santa Cruz',    syllables: 3, stressPosition: 'last' },
  { word: 'Monterey',      syllables: 3, stressPosition: 'last' },
  { word: 'Waikiki',       syllables: 3, stressPosition: 'last' },
  { word: 'Kamuela',       syllables: 4, stressPosition: 'any' },
  { word: 'Hanalei',       syllables: 3, stressPosition: 'any' },
  { word: 'Palo Alto',     syllables: 4, stressPosition: 'any' },
  { word: 'Santa Monica',  syllables: 5, stressPosition: 'any' },
  { word: 'Savannah',      syllables: 3, stressPosition: 'any' },
  { word: 'Catalina',      syllables: 4, stressPosition: 'any' },
  { word: 'Capistrano',    syllables: 4, stressPosition: 'any' },
  { word: 'Portofino',     syllables: 4, stressPosition: 'any' },
  { word: 'Cinque Terre',  syllables: 4, stressPosition: 'any' },
  { word: 'Amalfi',        syllables: 3, stressPosition: 'first' },
]

// ── VERB:motion ───────────────────────────────────────────────────────────
// Present participle motion verbs, 2–3 syllables
const VERB_MOTION: Word[] = [
  { word: 'walking',    syllables: 2, stressPosition: 'first' },
  { word: 'wandering',  syllables: 3, stressPosition: 'first' },
  { word: 'drifting',   syllables: 2, stressPosition: 'first' },
  { word: 'floating',   syllables: 2, stressPosition: 'first' },
  { word: 'gliding',    syllables: 2, stressPosition: 'first' },
  { word: 'strolling',  syllables: 2, stressPosition: 'first' },
  { word: 'sauntering', syllables: 3, stressPosition: 'first' },
  { word: 'dancing',    syllables: 2, stressPosition: 'first' },
  { word: 'swaying',    syllables: 2, stressPosition: 'first' },
]

// ── EXCL:appreciation ─────────────────────────────────────────────────────
// 1–2 syllable exclamations of appreciation/awe
const EXCL_APPRECIATION: Word[] = [
  { word: 'ah',   syllables: 1, stressPosition: 'any' },
  { word: 'oh',   syllables: 1, stressPosition: 'any' },
  { word: 'ooh',  syllables: 1, stressPosition: 'any' },
  { word: 'wow',  syllables: 1, stressPosition: 'any' },
  { word: 'hey',  syllables: 1, stressPosition: 'any' },
  { word: 'whoa', syllables: 1, stressPosition: 'any' },
  { word: 'damn', syllables: 1, stressPosition: 'any' },
  { word: 'my',   syllables: 1, stressPosition: 'any' },
  { word: 'aye',  syllables: 1, stressPosition: 'any' },
]

// ── ADV:sadly-type ────────────────────────────────────────────────────────
// Adverbs for B-line1 — rhyme GROUP alpha ANCHOR
// Stress on first syllable; -ly words ending in a soft sound
const ADV_SADLY: Word[] = [
  { word: 'sadly',      syllables: 2, stressPosition: 'first', rhyme: 'adly' },
  { word: 'wistfully',  syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'quietly',    syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'longingly',  syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'tenderly',   syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'helplessly', syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'hopelessly', syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'hungrily',   syllables: 3, stressPosition: 'first', rhyme: 'ly' },
]

// ── ADV:willingly-type ────────────────────────────────────────────────────
// Adverbs for B-line3 — rhyme GROUP alpha CONSTRAINED (must rhyme with anchor)
// Pairs are listed as comments. Filtered by `rhyme` in lib/song.ts.
const ADV_WILLINGLY: Word[] = [
  // pairs with 'sadly'
  { word: 'gladly',   syllables: 2, stressPosition: 'first', rhyme: 'adly' },
  { word: 'badly',    syllables: 2, stressPosition: 'first', rhyme: 'adly' },
  { word: 'madly',    syllables: 2, stressPosition: 'first', rhyme: 'adly' },
  // pairs with 'wistfully' / 'longingly' etc.
  { word: 'willingly',syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'lovingly', syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'instantly',syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'openly',   syllables: 3, stressPosition: 'first', rhyme: 'ly' },
  { word: 'eagerly',  syllables: 3, stressPosition: 'first', rhyme: 'ly' },
]

// ── NOUN:destination ──────────────────────────────────────────────────────
// Keyed by rhyme sound (beta group anchor).
// The bridge ends on Person B's nominative: he/she → -ee, they → -ay
// The lyric supplies "to the", so entries must work after an article.
export const DESTINATION_POOLS: Record<'-ee' | '-ay', Word[]> = {
  '-ee': [
    { word: 'sea',     syllables: 1, stressPosition: 'any' },
    { word: 'quay',    syllables: 1, stressPosition: 'any' },
    { word: 'levee',   syllables: 2, stressPosition: 'first' },
    { word: 'marquee', syllables: 2, stressPosition: 'last' },
    { word: 'jubilee', syllables: 3, stressPosition: 'last' },
  ],
  '-ay': [
    { word: 'bay',     syllables: 1, stressPosition: 'any' },
    { word: 'café',    syllables: 2, stressPosition: 'last' },
    { word: 'ballet',  syllables: 2, stressPosition: 'last' },
    { word: 'subway',  syllables: 2, stressPosition: 'first' },
    { word: 'cabaret', syllables: 3, stressPosition: 'last' },
  ],
}

// ── A2-specific pools ─────────────────────────────────────────────────────

// "When she walks" — bare present tense motion verb
const VERB_MOTION_SIMPLE: Word[] = [
  { word: 'walks',   syllables: 1, stressPosition: 'any' },
  { word: 'moves',   syllables: 1, stressPosition: 'any' },
  { word: 'glides',  syllables: 1, stressPosition: 'any' },
  { word: 'drifts',  syllables: 1, stressPosition: 'any' },
  { word: 'flows',   syllables: 1, stressPosition: 'any' },
  { word: 'sways',   syllables: 1, stressPosition: 'any' },
  { word: 'floats',  syllables: 1, stressPosition: 'any' },
  { word: 'strolls', syllables: 1, stressPosition: 'any' },
]

// "she's like a samba" — dance or music form
const NOUN_DANCE: Word[] = [
  { word: 'samba',   syllables: 2, stressPosition: 'first' },
  { word: 'bossa',   syllables: 2, stressPosition: 'first' },
  { word: 'rumba',   syllables: 2, stressPosition: 'first' },
  { word: 'mambo',   syllables: 2, stressPosition: 'first' },
  { word: 'tango',   syllables: 2, stressPosition: 'first' },
  { word: 'waltz',   syllables: 1, stressPosition: 'any'   },
  { word: 'bolero',  syllables: 3, stressPosition: 'last'  },
  { word: 'baião',   syllables: 2, stressPosition: 'last'  },
]

// "That swings so cool" — rhythmic present tense verb
const VERB_SWING: Word[] = [
  { word: 'swings', syllables: 1, stressPosition: 'any' },
  { word: 'rocks',  syllables: 1, stressPosition: 'any' },
  { word: 'flows',  syllables: 1, stressPosition: 'any' },
  { word: 'lifts',  syllables: 1, stressPosition: 'any' },
  { word: 'burns',  syllables: 1, stressPosition: 'any' },
  { word: 'gleams', syllables: 1, stressPosition: 'any' },
  { word: 'rings',  syllables: 1, stressPosition: 'any' },
]

// "and sways so gently" — paired swaying/floating verb
const VERB_SWAY: Word[] = [
  { word: 'sways',  syllables: 1, stressPosition: 'any' },
  { word: 'drifts', syllables: 1, stressPosition: 'any' },
  { word: 'bends',  syllables: 1, stressPosition: 'any' },
  { word: 'turns',  syllables: 1, stressPosition: 'any' },
  { word: 'glows',  syllables: 1, stressPosition: 'any' },
  { word: 'floats', syllables: 1, stressPosition: 'any' },
  { word: 'breathes',syllables: 1, stressPosition: 'any' },
]

// "swings so cool" — quality adjective
const ADJ_COOL: Word[] = [
  { word: 'cool',    syllables: 1, stressPosition: 'any' },
  { word: 'smooth',  syllables: 1, stressPosition: 'any' },
  { word: 'light',   syllables: 1, stressPosition: 'any' },
  { word: 'warm',    syllables: 1, stressPosition: 'any' },
  { word: 'sweet',   syllables: 1, stressPosition: 'any' },
  { word: 'deep',    syllables: 1, stressPosition: 'any' },
  { word: 'pure',    syllables: 1, stressPosition: 'any' },
  { word: 'bright',  syllables: 1, stressPosition: 'any' },
]

// "sways so gently" — manner adverb
const ADV_GENTLY: Word[] = [
  { word: 'gently',   syllables: 2, stressPosition: 'first' },
  { word: 'softly',   syllables: 2, stressPosition: 'first' },
  { word: 'lightly',  syllables: 2, stressPosition: 'first' },
  { word: 'slowly',   syllables: 2, stressPosition: 'first' },
  { word: 'sweetly',  syllables: 2, stressPosition: 'first' },
  { word: 'quietly',  syllables: 3, stressPosition: 'first' },
  { word: 'easy',     syllables: 2, stressPosition: 'first' },
  { word: 'freely',   syllables: 2, stressPosition: 'first' },
]

// ── Main export ───────────────────────────────────────────────────────────
// Flat pool keyed by SlotType (destination is handled separately via DESTINATION_POOLS)
export const WORD_POOLS: Partial<WordPool> = {
  'ADJ':                ADJ,
  'ADJ-PHRASE':         ADJ_PHRASE,
  'NOUN:person-A':      NOUN_PERSON_A,
  'PLACE':              PLACE,
  'VERB:motion':        VERB_MOTION,
  'EXCL:appreciation':  EXCL_APPRECIATION,
  'ADV:sadly-type':     ADV_SADLY,
  'ADV:willingly-type': ADV_WILLINGLY,
  // A2-specific
  'VERB:motion-simple': VERB_MOTION_SIMPLE,
  'NOUN:dance':         NOUN_DANCE,
  'VERB:swing':         VERB_SWING,
  'VERB:sway':          VERB_SWAY,
  'ADJ:cool-type':      ADJ_COOL,
  'ADV:gently-type':    ADV_GENTLY,
}

// Helper: get pool for a slot type, falling back to [] for destination
export function getPool(type: SlotType, rhymeSound?: '-ee' | '-ay'): Word[] {
  if (type === 'NOUN:destination') {
    if (!rhymeSound) return []
    return DESTINATION_POOLS[rhymeSound] ?? []
  }
  return WORD_POOLS[type] ?? []
}

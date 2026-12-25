import type { PronounLabel, Slot } from '../types/schema'
import { DESTINATION_RHYME_SOUND, PRONOUNS } from '../types/schema'
import type { SlotValues } from '../types/generation'
import { SLOTS, SLOT_BY_ID } from '../data/slots'
import { DESTINATION_POOLS, WORD_POOLS, getPool } from '../data/wordPools'
import type { Word } from '../data/wordPools'

export interface Song {
  personA: PronounLabel
  personB: PronounLabel
  slots: SlotValues
  kept: string[]      // slot ids that shuffle leaves alone
  dedication: string
}

export const DEFAULT_SONG: Song = {
  personA: 'she',
  personB: 'he',
  kept: [],
  dedication: '',
  slots: {
    'A-L1-adj1': 'bold and',
    'A-L1-adj2': 'witty',
    'A-L1-phrase': 'full of fire',
    'A-L2-noun': 'stranger',
    'A-L2-place': 'Portofino',
    'A-L2-verb': 'sauntering',
    'A-L3-excl': 'whoa',
    'A2-L1-verb': 'moves',
    'A2-L1-dance': 'bolero',
    'A2-L2-verb1': 'burns',
    'A2-L2-adj': 'bright',
    'A2-L2-verb2': 'turns',
    'A2-L2-adv': 'slowly',
    'B-L1-adv': 'helplessly',
    'B-L3-adv': 'willingly',
    'B-L4-destination': 'quay',
  },
}

// ── Reading words ─────────────────────────────────────────────────────────

const ALL_WORDS = new Map<string, Word>(
  [...Object.values(WORD_POOLS).flat(), ...Object.values(DESTINATION_POOLS).flat()]
    .map(w => [w.word.toLowerCase(), w])
)

export function countSyllables(text: string): number {
  const known = ALL_WORDS.get(text.toLowerCase())
  if (known) return known.syllables
  return text.split(/[\s-]+/).filter(Boolean).reduce((n, raw) => {
    const w = raw.toLowerCase().replace(/[^\p{L}]/gu, '')
    const accentedEnd = /[éèêáàâãóôõíú]$/.test(w)
    const plain = w.normalize('NFD').replace(/\p{M}/gu, '')
    if (!plain) return n
    const groups = plain.match(/[aeiouy]+/g)?.length ?? 1
    const silentE = !accentedEnd && /[^aeiouy]e$/.test(plain) && !/[^aeiouy]le$/.test(plain)
    return n + Math.max(1, groups - (silentE ? 1 : 0))
  }, 0)
}

// One-syllable ADJ values carry their own " and" to fill the bar. Hide it when
// listing words, and add it to words people type.
export const bareWord = (value: string) => value.replace(/ and$/, '')

export function fromTyped(slotId: string, typed: string): string {
  const text = typed.replace(/\s+/g, ' ').trim()
  if (SLOT_BY_ID[slotId]?.type !== 'ADJ' || !text) return text
  const bare = bareWord(text)
  return countSyllables(bare) === 1 ? `${bare} and` : bare
}

export const adjText = (value: string) => (value.endsWith(' and') ? value : `${value},`)

// "walks" → "walk", "passes" → "pass"
export const pluralVerb = (verb: string) =>
  verb.replace(/(ss|sh|ch|x|zz)es$/, '$1').replace(/([^s])s$/, '$1')

export function songTitle(song: Song): string {
  return `The ${song.slots['A-L2-noun']} from ${song.slots['A-L2-place']}`
}

// ── Choosing words ────────────────────────────────────────────────────────

const rhymeOf = (value: string | undefined) => ALL_WORDS.get((value ?? '').toLowerCase())?.rhyme

const destinationSound = (p: PronounLabel) =>
  DESTINATION_RHYME_SOUND[PRONOUNS[p].objective] as '-ee' | '-ay'

// Words that fit this slot right now, rhymes included.
export function optionsFor(slot: Slot, song: Song): Word[] {
  const pool = getPool(slot.type, destinationSound(song.personB))
  if (slot.rhymeGroup !== 'alpha' || slot.rhymeRole !== 'constrained') return pool
  const sound = rhymeOf(song.slots['B-L1-adv'])
  return sound ? pool.filter(w => w.rhyme === sound) : pool
}

const PERSON_NOUN: Record<string, PronounLabel> = { girl: 'she', boy: 'he' }

const CLASHES = [
  ['tall', 'short'], ['warm', 'cool'], ['calm', 'fierce'], ['calm', 'fire'],
  ['soft', 'sharp'], ['quiet', 'bold'], ['quiet', 'laughing'], ['gentle', 'fierce'],
]
const clashes = (a: string, b: string) => {
  const [x, y] = [a.split(' '), b.split(' ')]
  return CLASHES.some(([p, q]) =>
    (x.includes(p!) && y.includes(q!)) || (x.includes(q!) && y.includes(p!)))
}

// Rough stem, so "sways" and "swaying" count as a repeat
const stems = (value: string) =>
  value.toLowerCase().split(' ').filter(w => !['and', 'of', 'with', 'to', 'in'].includes(w)).map(w => w.slice(0, 4))

const TEMPLATE_STEMS = ['walk', 'hear'] // already sung in the fixed text
const LINE_1 = ['A-L1-adj1', 'A-L1-adj2', 'A-L1-phrase']

function pick(slot: Slot, song: Song, random: () => number): string {
  const others = Object.entries(song.slots).filter(([id]) => id !== slot.id)
  const used = new Set([...TEMPLATE_STEMS, ...others.flatMap(([, v]) => stems(v))])
  let pool = optionsFor(slot, song)
  if (slot.rhymeRole === 'anchor' && slot.rhymeGroup === 'alpha') {
    const sound = rhymeOf(song.slots['B-L3-adv'])
    if (sound) pool = pool.filter(w => w.rhyme === sound)
  }
  const fits = pool.filter(({ word }) => {
    const gender = PERSON_NOUN[word]
    if (gender && gender !== song.personA) return false
    if (LINE_1.includes(slot.id) && others.some(([id, v]) => LINE_1.includes(id) && clashes(word, v))) return false
    return !stems(word).some(s => used.has(s))
  })
  const from = fits.length ? fits : pool
  return from[Math.floor(random() * from.length)]!.word
}

// Swap a word the user did not just touch, so it is no longer "kept".
function repick(song: Song, slotId: string, random: () => number): Song {
  return {
    ...song,
    slots: { ...song.slots, [slotId]: pick(SLOT_BY_ID[slotId]!, song, random) },
    kept: song.kept.filter(id => id !== slotId),
  }
}

export function setWord(song: Song, slotId: string, value: string, random = Math.random): Song {
  const next = {
    ...song,
    slots: { ...song.slots, [slotId]: value },
    kept: song.kept.includes(slotId) ? song.kept : [...song.kept, slotId],
  }
  // The bridge adverbs rhyme: changing either brings the other along, unless
  // one of them is a typed word whose rhyme we don't know.
  const pair = ['B-L1-adv', 'B-L3-adv']
  if (!pair.includes(slotId)) return next
  const [first, second] = pair.map(id => rhymeOf(next.slots[id]))
  if (!first || !second || first === second) return next
  return repick(next, pair.find(id => id !== slotId)!, random)
}

export function setPeople(song: Song, people: Partial<Pick<Song, 'personA' | 'personB'>>, random = Math.random): Song {
  let next = { ...song, ...people }
  const nounFor = PERSON_NOUN[next.slots['A-L2-noun'] ?? '']
  if (nounFor && nounFor !== next.personA) next = repick(next, 'A-L2-noun', random)

  const sound = destinationSound(next.personB)
  const oldSound = destinationSound(song.personB)
  if (sound !== oldSound && DESTINATION_POOLS[oldSound].some(w => w.word === next.slots['B-L4-destination'])) {
    next = repick(next, 'B-L4-destination', random)
  }
  return next
}

export function shuffle(song: Song, random = Math.random): Song {
  const open = SLOTS.filter(s => !song.kept.includes(s.id))
  const next: Song = { ...song, slots: { ...song.slots } }
  for (const s of open) delete next.slots[s.id]
  for (const slot of open) next.slots[slot.id] = pick(slot, next, random)
  return next
}

// ── Links ─────────────────────────────────────────────────────────────────
// The whole song lives in the URL hash, so it can be shared without a server
// and the words never reach one.

export const MAX_WORD = 40
export const MAX_DEDICATION = 60
const clip = (s: string, max: number) => s.replace(/\s+/g, ' ').trim().slice(0, max)

export function encodeSong(song: Song): string {
  const q = new URLSearchParams({ a: song.personA, b: song.personB })
  if (song.dedication.trim()) q.set('for', song.dedication.trim())
  for (const s of SLOTS) q.set(s.id, song.slots[s.id] ?? '')
  if (song.kept.length) q.set('keep', song.kept.join(','))
  return q.toString()
}

export function decodeSong(hash: string): Song | null {
  const q = new URLSearchParams(hash.replace(/^#/, ''))
  if (!q.has('a')) return null
  const person = (key: string, fallback: PronounLabel) => {
    const v = q.get(key) ?? ''
    return Object.hasOwn(PRONOUNS, v) ? (v as PronounLabel) : fallback
  }
  const slots: SlotValues = {}
  for (const s of SLOTS) slots[s.id] = clip(q.get(s.id) ?? '', MAX_WORD) || DEFAULT_SONG.slots[s.id]!
  return {
    personA: person('a', DEFAULT_SONG.personA),
    personB: person('b', DEFAULT_SONG.personB),
    slots,
    kept: (q.get('keep') ?? '').split(',').filter(id => Object.hasOwn(SLOT_BY_ID, id)),
    dedication: clip(q.get('for') ?? '', MAX_DEDICATION),
  }
}

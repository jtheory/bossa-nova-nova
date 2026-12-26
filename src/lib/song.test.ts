import { describe, expect, test } from 'bun:test'
import { SLOTS, SLOT_BY_ID } from '../data/slots'
import { getPool } from '../data/wordPools'
import {
  DEFAULT_SONG, adjText, countSyllables, decodeSong, encodeSong, fromTyped,
  optionsFor, pluralVerb, setPeople, setWord, shuffle,
} from './song'

const words = (id: string, song = DEFAULT_SONG) => optionsFor(SLOT_BY_ID[id]!, song).map(w => w.word)

test('every slot has a default that belongs to its pool', () => {
  for (const s of SLOTS) expect(words(s.id)).toContain(DEFAULT_SONG.slots[s.id]!)
})

test('listed words fit the syllable range of their slot', () => {
  for (const s of SLOTS) for (const sound of ['-ee', '-ay'] as const) {
    for (const w of getPool(s.type, sound)) {
      expect(`${w.word}: ${w.syllables >= s.syllablesMin && w.syllables <= s.syllablesMax}`).toBe(`${w.word}: true`)
    }
  }
})

describe('rhymes', () => {
  test('changing the first bridge adverb brings the second with it', () => {
    const song = setWord(DEFAULT_SONG, 'B-L1-adv', 'sadly')
    expect(words('B-L3-adv', song)).toContain(song.slots['B-L3-adv']!)
    expect(words('B-L3-adv', song)).not.toContain('willingly')
  })
  test('destination follows the watcher, and stays put when the sound does not change', () => {
    expect(setPeople(DEFAULT_SONG, { personB: 'she' }).slots['B-L4-destination']).toBe('quay')
    const they = setPeople(DEFAULT_SONG, { personB: 'they' })
    expect(words('B-L4-destination', they)).toContain(they.slots['B-L4-destination']!)
  })
  test('changing the second adverb brings the first with it', () => {
    const song = setWord(DEFAULT_SONG, 'B-L3-adv', 'gladly')
    expect(song.slots['B-L3-adv']).toBe('gladly')
    expect(song.slots['B-L1-adv']).toBe('sadly')
  })
  test('typed words are never overwritten', () => {
    const song = setPeople(setWord(DEFAULT_SONG, 'B-L4-destination', 'bakery'), { personB: 'they' })
    expect(song.slots['B-L4-destination']).toBe('bakery')
  })
})

test('shuffle keeps chosen words, rhymes, and avoids clashes', () => {
  const base = setWord(setWord(DEFAULT_SONG, 'A-L1-adj1', 'warm and'), 'B-L3-adv', 'gladly')
  for (let i = 0; i < 500; i++) {
    const { slots } = shuffle(base)
    expect(slots['A-L1-adj1']).toBe('warm and')
    expect(slots['B-L3-adv']).toBe('gladly')
    expect(slots['B-L1-adv']).toBe('sadly')
    expect(slots['A-L1-adj2']).not.toBe('cool and')
    expect(slots['A-L2-noun']).not.toBe('boy')
    expect(Object.values(slots).every(Boolean)).toBe(true)
  }
})

test('typed adjectives get the "and" that fills the bar', () => {
  expect(fromTyped('A-L1-adj1', ' shy ')).toBe('shy and')
  expect(fromTyped('A-L1-adj1', 'freckled')).toBe('freckled')
  expect(fromTyped('A-L2-place', 'Leeds')).toBe('Leeds')
  expect(adjText('freckled')).toBe('freckled,')
})

test('syllables and verb forms', () => {
  expect(['Leeds', 'Lisbon', 'New Orleans', 'São Paulo', 'café', 'grace'].map(countSyllables)).toEqual([1, 2, 3, 3, 2, 1])
  expect(['walks', 'glides', 'passes', 'dances'].map(pluralVerb)).toEqual(['walk', 'glide', 'pass', 'dance'])
})

describe('links', () => {
  test('round trip', () => {
    const song = { ...setWord(DEFAULT_SONG, 'A-L2-place', 'São Paulo & beyond'), dedication: 'Ana + Luís' }
    expect(decodeSong('#' + encodeSong(song))).toEqual(song)
  })
  test('junk falls back to defaults', () => {
    expect(decodeSong('')).toBeNull()
    const song = decodeSong('#a=toString&b=nope&keep=constructor,x&A-L2-place=' + 'z'.repeat(500))!
    expect(song.personA).toBe('she')
    expect(song.kept).toEqual([])
    expect(song.slots['A-L2-place']!.length).toBe(40)
  })
})

test("the original song's opening adjectives are not offered", () => {
  for (const id of ['A-L1-adj1', 'A-L1-adj2']) {
    for (const w of ['tall and', 'tan and', 'young and', 'lovely']) expect(words(id)).not.toContain(w)
  }
})

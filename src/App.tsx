import { useState } from 'react'
import type { PronounLabel } from './types/schema'
import { PRONOUNS, DESTINATION_RHYME_SOUND } from './types/schema'
import type { SlotValues } from './types/generation'
import { SLOTS } from './data/slots'
import { getPool } from './data/wordPools'
import { PronounSelector } from './components/PronounSelector'
import { LyricDisplay } from './components/LyricDisplay'
import { ChordDiagram } from './components/ChordDiagram'
import { BOSSA_CHORDS, B_CHORDS, A1_CHORD_MAP, A2_CHORD_MAP, A3_CHORD_MAP, B_CHORD_MAP } from './data/chords'

// Pick varied words from each slot's pool as defaults (stagger index by slot position)
function defaultSlots(personBObjective: string): SlotValues {
  const rhymeSound = DESTINATION_RHYME_SOUND[personBObjective] as '-ee' | '-ay' | undefined
  const vals: SlotValues = {}
  for (let i = 0; i < SLOTS.length; i++) {
    const slot = SLOTS[i]!
    const pool = getPool(slot.type, slot.id === 'B-L4-destination' ? rhymeSound : undefined)
    if (pool.length > 0) vals[slot.id] = pool[i % pool.length]!.word
  }
  return vals
}

export default function App() {
  const [personA, setPersonA] = useState<PronounLabel>('she')
  const [personB, setPersonB] = useState<PronounLabel>('he')
  const [slots, setSlots] = useState<SlotValues>(() =>
    defaultSlots(PRONOUNS['he'].objective)
  )

  function handleSlotChange(slotId: string, value: string) {
    setSlots(prev => ({ ...prev, [slotId]: value }))
  }

  // When Person B pronoun changes, re-seed the destination slot
  function handlePersonBChange(p: PronounLabel) {
    setPersonB(p)
    const rhymeSound = DESTINATION_RHYME_SOUND[PRONOUNS[p].objective] as '-ee' | '-ay' | undefined
    const destPool = getPool('NOUN:destination', rhymeSound)
    if (destPool[0]) {
      setSlots(prev => ({ ...prev, 'B-L4-destination': destPool[0]!.word }))
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="border-b border-stone-200 bg-white px-6 py-4">
        <h1 className="text-2xl font-bold tracking-tight">bossa-nova-nova</h1>
        <p className="text-sm text-stone-500 mt-0.5">
          A personalized bossa nova, for two people
        </p>
      </header>

      {/* max-w targets A4 printable width (≈698px) + px-6 padding (48px) = 746px */}
      <main className="max-w-[46.625rem] mx-auto px-6 py-10 space-y-10">

        {/* Pronoun selectors */}
        <section className="space-y-3">
          <h2 className="text-xs uppercase tracking-widest text-stone-400">Who's who</h2>
          <PronounSelector
            label="Person A"
            value={personA}
            onChange={setPersonA}
          />
          <PronounSelector
            label="Person B"
            value={personB}
            onChange={handlePersonBChange}
          />
        </section>

        {/* Chord diagrams */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-4">Chords</h2>
          <div className="flex flex-wrap gap-4">
            {[...BOSSA_CHORDS, ...B_CHORDS].map((chord, i) => (
              <ChordDiagram key={`${chord.name}-${i}`} voicing={chord} width={80} />
            ))}
          </div>
        </section>

        {/* Lyric display */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-6">
            Your song — tap any word to change it
          </h2>
          <LyricDisplay
            slots={slots}
            pronounA={PRONOUNS[personA]}
            pronounB={PRONOUNS[personB]}
            onChange={handleSlotChange}
            a1ChordMap={A1_CHORD_MAP}
            a2ChordMap={A2_CHORD_MAP}
            a3ChordMap={A3_CHORD_MAP}
            bChordMap={B_CHORD_MAP}
          />
        </section>

      </main>
    </div>
  )
}

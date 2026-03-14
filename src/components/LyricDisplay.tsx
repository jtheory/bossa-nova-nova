import { SlotPicker } from './SlotPicker'
import { ChordedToken } from './ChordedToken'
import type { SlotValues } from '../types/generation'
import type { PronounSet } from '../types/schema'
import { DESTINATION_RHYME_SOUND } from '../types/schema'
import type { ChordMap } from '../types/chordMap'
import type { ChordVoicing } from './ChordDiagram'

interface LyricDisplayProps {
  slots: SlotValues
  pronounA: PronounSet
  pronounB: PronounSet
  onChange: (slotId: string, value: string) => void
  aChordMap?: ChordMap
  a2ChordMap?: ChordMap
  a3ChordMap?: ChordMap
  bChordMap?: ChordMap
}

// Nbsp-padded wrapper so spaces survive inside flex containers
function T({ children }: { children: React.ReactNode }) {
  return <span className="text-stone-800" style={{ whiteSpace: 'pre' }}>{children}</span>
}

function P({ children }: { children: string }) {
  return <span className="text-indigo-700 font-medium">{children}</span>
}

export function LyricDisplay({
  slots, pronounA, pronounB, onChange, aChordMap = {}, a2ChordMap, a3ChordMap, bChordMap = {},
}: LyricDisplayProps) {
  const rhymeSound = DESTINATION_RHYME_SOUND[pronounB.objective] as '-ee' | '-ay' | undefined

  function chordForSlot(lineKey: string, slotId: string, map: ChordMap): ChordVoicing | undefined {
    return map[lineKey]?.find(c => c.anchor.type === 'slot' && c.anchor.slotId === slotId)?.chord
  }
  function chordForFixed(lineKey: string, text: string, map: ChordMap, index = 0): ChordVoicing | undefined {
    return map[lineKey]?.find(c =>
      c.anchor.type === 'fixed' && c.anchor.text === text && (c.anchor.index ?? 0) === index
    )?.chord
  }
  function chordForInterlude(lineKey: string, map: ChordMap, index = 0): ChordVoicing | undefined {
    return map[lineKey]?.find(c => c.anchor.type === 'interlude' && (c.anchor.index ?? 0) === index)?.chord
  }
  function hasChords(lineKey: string, map: ChordMap): boolean {
    return (map[lineKey]?.length ?? 0) > 0
  }

  function slot(id: string, type: Parameters<typeof SlotPicker>[0]['type']) {
    return (
      <SlotPicker
        slotId={id}
        type={type}
        value={slots[id] ?? ''}
        rhymeSound={id === 'B-L4-destination' ? rhymeSound : undefined}
        onChange={onChange}
      />
    )
  }

  // Wraps content in ChordedToken only when the line has chords, so
  // all tokens on a chorded line share the same two-row height.
  function tok(chord: ChordVoicing | undefined, lineHasChords: boolean, content: React.ReactNode) {
    if (!lineHasChords) return <>{content}</>
    return <ChordedToken chord={chord}>{content}</ChordedToken>
  }

  function ASection({ label, variant }: { label: string; variant: 'A1' | 'A2' | 'A3' }) {
    const map = variant === 'A2' && a2ChordMap ? a2ChordMap
              : variant === 'A3' && a3ChordMap ? a3ChordMap
              : aChordMap
    const l1HasChords = hasChords('A-L1', map)
    const l2HasChords = hasChords('A-L2', map)
    const l3HasChords = hasChords('A-L3', map)
    const interludeChord = chordForInterlude('A-L3', map)

    // A1: "And when [A-nom] passes, each one [A-nom] passes goes, [excl]"
    // A2/A3: "And when [A-nom] passes, [B-nom] smiles, but [A-nom] doesn't see"
    const line3 = variant === 'A1' ? (
      <div className="mb-3">
        {tok(undefined, l3HasChords, <T>And </T>)}
        {tok(chordForFixed('A-L3', 'when', map), l3HasChords, <T>when </T>)}
        {tok(undefined, l3HasChords, <P>{pronounA.nominative}</P>)}
        {tok(undefined, l3HasChords, <T> passes, each </T>)}
        {tok(chordForFixed('A-L3', 'one', map), l3HasChords, <T>one </T>)}
        {tok(undefined, l3HasChords, <P>{pronounA.nominative}</P>)}
        {tok(undefined, l3HasChords, <T> passes goes, </T>)}
        {tok(chordForSlot('A-L3', 'A-L3-excl', map), l3HasChords, slot('A-L3-excl', 'EXCL:appreciation'))}
        {interludeChord && <ChordedToken chord={interludeChord}><T> </T></ChordedToken>}
      </div>
    ) : (
      <div className="mb-3">
        {tok(undefined, l3HasChords, <T>And </T>)}
        {tok(chordForFixed('A-L3', 'when', map), l3HasChords, <T>when </T>)}
        {tok(undefined, l3HasChords, <P>{pronounA.nominative}</P>)}
        {tok(undefined, l3HasChords, <T> passes, </T>)}
        {tok(undefined, l3HasChords, <P>{pronounB.nominative}</P>)}
        {tok(chordForFixed('A-L3', 'smiles', map), l3HasChords, <T> smiles, but </T>)}
        {tok(chordForPronoun('A-L3', 'pronoun-A-nom', map), l3HasChords, <P>{pronounA.nominative}</P>)}
        {tok(undefined, l3HasChords, <T> doesn't </T>)}
        {tok(chordForFixed('A-L3', 'see', map), l3HasChords, <T>see</T>)}
        {interludeChord && <ChordedToken chord={interludeChord}><T> </T></ChordedToken>}
      </div>
    )

    return (
      <section>
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">{label}</p>

        {variant === 'A2' ? (<>
          {/* A2-L1: When [A-nom] walks, [A-nom]'s like a samba */}
          <div className="mb-3">
            {tok(chordForFixed('A-L1', 'When', map), l1HasChords, <T>When </T>)}
            {tok(undefined, l1HasChords, <P>{pronounA.nominative}</P>)}
            {tok(undefined, l1HasChords, <T> </T>)}
            {tok(chordForSlot('A-L1', 'A2-L1-verb', map), l1HasChords, slot('A2-L1-verb', 'VERB:motion-simple'))}
            {tok(undefined, l1HasChords, <T>, </T>)}
            {tok(undefined, l1HasChords, <P>{pronounA.nominative}</P>)}
            {tok(undefined, l1HasChords, <T>'s like a </T>)}
            {tok(chordForSlot('A-L1', 'A2-L1-dance', map), l1HasChords, slot('A2-L1-dance', 'NOUN:dance'))}
          </div>
          {/* A2-L2: That swings so cool and sways so gently */}
          <div className="mb-3">
            {tok(undefined, l2HasChords, <T>That </T>)}
            {tok(chordForSlot('A-L2', 'A2-L2-verb1', map), l2HasChords, slot('A2-L2-verb1', 'VERB:swing'))}
            {tok(undefined, l2HasChords, <T> so </T>)}
            {tok(chordForSlot('A-L2', 'A2-L2-adj', map), l2HasChords, slot('A2-L2-adj', 'ADJ:cool-type'))}
            {tok(undefined, l2HasChords, <T> and </T>)}
            {tok(chordForSlot('A-L2', 'A2-L2-verb2', map), l2HasChords, slot('A2-L2-verb2', 'VERB:sway'))}
            {tok(undefined, l2HasChords, <T> so </T>)}
            {tok(chordForSlot('A-L2', 'A2-L2-adv', map), l2HasChords, slot('A2-L2-adv', 'ADV:gently-type'))}
          </div>
        </>) : (<>
          {/* A1/A3-L1: [adj] and [adj] and [adj] and [phrase] */}
          <div className="mb-3">
            {tok(chordForSlot('A-L1', 'A-L1-adj1', map), l1HasChords, slot('A-L1-adj1', 'ADJ'))}
            {tok(undefined, l1HasChords, <T> and </T>)}
            {tok(undefined, l1HasChords, slot('A-L1-adj2', 'ADJ'))}
            {tok(undefined, l1HasChords, <T> and </T>)}
            {tok(undefined, l1HasChords, slot('A-L1-adj3', 'ADJ'))}
            {tok(undefined, l1HasChords, <T> and </T>)}
            {tok(undefined, l1HasChords, slot('A-L1-phrase', 'ADJ-PHRASE'))}
          </div>
          {/* A1/A3-L2: The [noun] from [place] goes [verb] */}
          <div className="mb-3">
            {tok(undefined, l2HasChords, <T>The </T>)}
            {tok(chordForSlot('A-L2', 'A-L2-noun', map), l2HasChords, slot('A-L2-noun', 'NOUN:person-A'))}
            {tok(undefined, l2HasChords, <T> from </T>)}
            {tok(undefined, l2HasChords, slot('A-L2-place', 'PLACE'))}
            {tok(undefined, l2HasChords, <T> goes </T>)}
            {tok(undefined, l2HasChords, slot('A-L2-verb', 'VERB:motion'))}
          </div>
        </>)}

        {line3}

        {variant === 'A3' && (() => {
          const l4Map = a3ChordMap ?? aChordMap
          const l4HasChords = hasChords('A-L4', l4Map)
          const interlude0 = chordForInterlude('A-L4', l4Map, 0)
          const interlude1 = chordForInterlude('A-L4', l4Map, 1)
          return (
            <div className="mb-3">
              {tok(undefined,                                   l4HasChords, <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                   l4HasChords, <T> just doesn't </T>)}
              {tok(chordForFixed('A-L4', 'see', l4Map, 0),    l4HasChords, <T>see</T>)}
              {interlude0 && <ChordedToken chord={interlude0}><T> </T></ChordedToken>}
              {tok(undefined,                                   l4HasChords, <T>, no </T>)}
              {tok(undefined,                                   l4HasChords, <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                   l4HasChords, <T> just doesn't </T>)}
              {tok(chordForFixed('A-L4', 'see', l4Map, 1),    l4HasChords, <T>see</T>)}
              {interlude1 && <ChordedToken chord={interlude1}><T> </T></ChordedToken>}
              {tok(undefined,                                   l4HasChords, <T> </T>)}
              {tok(undefined,                                   l4HasChords, <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                   l4HasChords, <T> just doesn't </T>)}
              {tok(chordForFixed('A-L4', 'see', l4Map, 2),    l4HasChords, <T>see</T>)}
            </div>
          )
        })()}
      </section>
    )
  }

  function chordForPronoun(lineKey: string, pType: 'pronoun-A-nom' | 'pronoun-A-obj' | 'pronoun-B-nom' | 'pronoun-B-obj', map: ChordMap): ChordVoicing | undefined {
    return map[lineKey]?.find(c => c.anchor.type === pType)?.chord
  }

  return (
    <div className="font-serif text-xl select-none">

      <ASection label="A1" variant="A1" />
      <ASection label="A2" variant="A2" />

      {/* ── B ───────────────────────────────────────────────────────── */}
      {(() => {
        const lk = (n: number) => `B-L${n}`
        const hc = (n: number) => hasChords(lk(n), bChordMap)
        return (
          <section className="mt-6">
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">B</p>

            {/* B-L1: Oh, but [B-nom] watches so [adv] */}
            <div className="mb-3">
              {tok(chordForFixed(lk(1), 'Oh', bChordMap),           hc(1), <T>Oh, but </T>)}
              {tok(undefined,                                          hc(1), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                          hc(1), <T> watches so </T>)}
              {tok(chordForSlot(lk(1), 'B-L1-adv', bChordMap),      hc(1), slot('B-L1-adv', 'ADV:sadly-type'))}
            </div>

            {/* B-L2: How can [B-nom] tell [A-obj] [B-nom] loves [A-obj] */}
            <div className="mb-3">
              {tok(chordForFixed(lk(2), 'How', bChordMap),           hc(2), <T>How can </T>)}
              {tok(undefined,                                          hc(2), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                          hc(2), <T> tell </T>)}
              {tok(undefined,                                          hc(2), <P>{pronounA.objective}</P>)}
              {tok(undefined,                                          hc(2), <T> </T>)}
              {tok(undefined,                                          hc(2), <P>{pronounB.nominative}</P>)}
              {tok(chordForFixed(lk(2), 'loves', bChordMap),         hc(2), <T> loves </T>)}
              {tok(undefined,                                          hc(2), <P>{pronounA.objective}</P>)}
            </div>

            {/* B-L3: Yes, [B-nom] would give [B-poss] heart [adv] */}
            <div className="mb-3">
              {tok(chordForFixed(lk(3), 'Yes', bChordMap),           hc(3), <T>Yes, </T>)}
              {tok(undefined,                                          hc(3), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                          hc(3), <T> would give </T>)}
              {tok(undefined,                                          hc(3), <P>{pronounB.possessive}</P>)}
              {tok(undefined,                                          hc(3), <T> heart </T>)}
              {tok(chordForSlot(lk(3), 'B-L3-adv', bChordMap),      hc(3), slot('B-L3-adv', 'ADV:willingly-type'))}
            </div>

            {/* B-L4: But each day, when [A-nom] walks to the [dest] */}
            <div className="mb-3">
              {tok(undefined,                                          hc(4), <T>But each </T>)}
              {tok(chordForFixed(lk(4), 'day', bChordMap),           hc(4), <T>day, when </T>)}
              {tok(undefined,                                          hc(4), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                          hc(4), <T> walks to the </T>)}
              {tok(chordForSlot(lk(4), 'B-L4-destination', bChordMap), hc(4), slot('B-L4-destination', 'NOUN:destination'))}
            </div>

            {/* B-L5: [A-nom] looks straight ahead, not at [A-nom] */}
            <div className="mb-3">
              {tok(undefined,                                              hc(5), <P>{pronounA.nominative}</P>)}
              {tok(chordForFixed(lk(5), 'looks', bChordMap),             hc(5), <T> looks straight ahead, not at </T>)}
              {tok(chordForPronoun(lk(5), 'pronoun-A-nom', bChordMap),   hc(5), <P>{pronounA.nominative}</P>)}
            </div>

          </section>
        )
      })()}

      <ASection label="A3" variant="A3" />

    </div>
  )
}

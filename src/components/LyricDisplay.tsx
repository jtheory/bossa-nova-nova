import { SlotPicker } from './SlotPicker'
import { ChordedToken, CHORD_HEIGHT } from './ChordedToken'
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
  a1ChordMap?: ChordMap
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
  slots, pronounA, pronounB, onChange, a1ChordMap = {}, a2ChordMap = {}, a3ChordMap = {}, bChordMap = {},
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
  function chordForPronoun(lineKey: string, pType: 'pronoun-A-nom' | 'pronoun-A-obj' | 'pronoun-B-nom' | 'pronoun-B-obj', map: ChordMap): ChordVoicing | undefined {
    return map[lineKey]?.find(c => c.anchor.type === pType)?.chord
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

  return (
    <div className="font-serif text-xl select-none">

      {/* ── A1 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a1ChordMap
        const hc = (l: string) => hasChords(l, m)
        const interlude = chordForInterlude('A-L3', m)
        return (
          <section>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">A1</p>

            {/* A1-L1: [adj] and [adj] and [phrase] — 1-syl adjs include trailing " and" */}
            <div className="mb-3" style={hc('A-L1') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForSlot('A-L1', 'A-L1-adj1', m), hc('A-L1'), slot('A-L1-adj1', 'ADJ'))}
              {tok(undefined,                              hc('A-L1'), slot('A-L1-adj2', 'ADJ'))}
              {tok(undefined,                              hc('A-L1'), slot('A-L1-phrase', 'ADJ-PHRASE'))}
            </div>

            {/* A1-L2: The [noun] from [place] goes [verb] */}
            <div className="mb-3" style={hc('A-L2') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                    hc('A-L2'), <T>The </T>)}
              {tok(chordForSlot('A-L2', 'A-L2-noun', m),       hc('A-L2'), slot('A-L2-noun', 'NOUN:person-A'))}
              {tok(undefined,                                    hc('A-L2'), <T> from </T>)}
              {tok(undefined,                                    hc('A-L2'), slot('A-L2-place', 'PLACE'))}
              {tok(undefined,                                    hc('A-L2'), <T> goes </T>)}
              {tok(undefined,                                    hc('A-L2'), slot('A-L2-verb', 'VERB:motion'))}
            </div>

            {/* A1-L3: And when [A-nom] passes, each one [A-nom] passes goes, [excl] */}
            <div className="mb-3" style={hc('A-L3') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                      hc('A-L3'), <T>And </T>)}
              {tok(chordForFixed('A-L3', 'when', m),             hc('A-L3'), <T>when </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> passes, each </T>)}
              {tok(chordForFixed('A-L3', 'one', m),              hc('A-L3'), <T>one </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> passes goes, </T>)}
              {tok(chordForSlot('A-L3', 'A-L3-excl', m),        hc('A-L3'), slot('A-L3-excl', 'EXCL:appreciation'))}
              {interlude && <ChordedToken chord={interlude} />}
            </div>
          </section>
        )
      })()}

      {/* ── A2 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a2ChordMap
        const hc = (l: string) => hasChords(l, m)
        const interlude = chordForInterlude('A-L3', m)
        return (
          <section>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">A2</p>

            {/* A2-L1: When [A-nom] [verb], [A-nom]'s like a [dance] */}
            <div className="mb-3" style={hc('A-L1') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForFixed('A-L1', 'When', m),            hc('A-L1'), <T>When </T>)}
              {tok(undefined,                                     hc('A-L1'), <P>{pronounA.nominative}</P>)}
              {tok(chordForSlot('A-L1', 'A2-L1-verb', m),      hc('A-L1'), <T> </T>)}
              {tok(undefined,                                     hc('A-L1'), slot('A2-L1-verb', 'VERB:motion-simple'))}
              {tok(undefined,                                     hc('A-L1'), <T>, </T>)}
              {tok(undefined,                                     hc('A-L1'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                     hc('A-L1'), <T>'s like a </T>)}
              {tok(chordForSlot('A-L1', 'A2-L1-dance', m),     hc('A-L1'), slot('A2-L1-dance', 'NOUN:dance'))}
            </div>

            {/* A2-L2: That [verb] so [adj] and [verb] so [adv] */}
            <div className="mb-3" style={hc('A-L2') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                        hc('A-L2'), <T>That </T>)}
              {tok(chordForSlot('A-L2', 'A2-L2-verb1', m),        hc('A-L2'), slot('A2-L2-verb1', 'VERB:swing'))}
              {tok(undefined,                                        hc('A-L2'), <T> so </T>)}
              {tok(chordForSlot('A-L2', 'A2-L2-adj', m),          hc('A-L2'), slot('A2-L2-adj', 'ADJ:cool-type'))}
              {tok(undefined,                                        hc('A-L2'), <T> and </T>)}
              {tok(chordForSlot('A-L2', 'A2-L2-verb2', m),        hc('A-L2'), slot('A2-L2-verb2', 'VERB:sway'))}
              {tok(undefined,                                        hc('A-L2'), <T> so </T>)}
              {tok(chordForSlot('A-L2', 'A2-L2-adv', m),          hc('A-L2'), slot('A2-L2-adv', 'ADV:gently-type'))}
            </div>

            {/* A2-L3: That when [A-nom] passes, each one [A-nom] passes goes, [excl] */}
            <div className="mb-3" style={hc('A-L3') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                      hc('A-L3'), <T>That </T>)}
              {tok(chordForFixed('A-L3', 'when', m),             hc('A-L3'), <T>when </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> passes, each </T>)}
              {tok(chordForFixed('A-L3', 'one', m),              hc('A-L3'), <T>one </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> passes goes, </T>)}
              {tok(chordForSlot('A-L3', 'A-L3-excl', m),        hc('A-L3'), slot('A-L3-excl', 'EXCL:appreciation'))}
              {interlude && <ChordedToken chord={interlude} />}
            </div>
          </section>
        )
      })()}

      {/* ── B ───────────────────────────────────────────────────────── */}
      {(() => {
        const m = bChordMap
        const lk = (n: number) => `B-L${n}`
        const hc = (n: number) => hasChords(lk(n), m)
        return (
          <section className="mt-6">
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">B</p>

            {/* B-L1: Oh, but [B-nom] watches so [adv] */}
            <div className="mb-3" style={hc(1) ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForFixed(lk(1), 'Oh', m),           hc(1), <T>Oh, but </T>)}
              {tok(undefined,                                 hc(1), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                 hc(1), <T> watches so </T>)}
              {tok(chordForSlot(lk(1), 'B-L1-adv', m),     hc(1), slot('B-L1-adv', 'ADV:sadly-type'))}
            </div>

            {/* B-L2: How can [B-nom] tell [A-obj] [B-nom] loves [A-obj] */}
            <div className="mb-3" style={hc(2) ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForFixed(lk(2), 'How', m),          hc(2), <T>How can </T>)}
              {tok(undefined,                                 hc(2), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                 hc(2), <T> tell </T>)}
              {tok(undefined,                                 hc(2), <P>{pronounA.objective}</P>)}
              {tok(undefined,                                 hc(2), <T> </T>)}
              {tok(undefined,                                 hc(2), <P>{pronounB.nominative}</P>)}
              {tok(chordForFixed(lk(2), 'loves', m),        hc(2), <T> loves </T>)}
              {tok(undefined,                                 hc(2), <P>{pronounA.objective}</P>)}
            </div>

            {/* B-L3: Yes, [B-nom] would give [B-poss] heart [adv] */}
            <div className="mb-3" style={hc(3) ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForFixed(lk(3), 'Yes', m),          hc(3), <T>Yes, </T>)}
              {tok(undefined,                                 hc(3), <P>{pronounB.nominative}</P>)}
              {tok(undefined,                                 hc(3), <T> would give </T>)}
              {tok(undefined,                                 hc(3), <P>{pronounB.possessive}</P>)}
              {tok(undefined,                                 hc(3), <T> heart </T>)}
              {tok(chordForSlot(lk(3), 'B-L3-adv', m),     hc(3), slot('B-L3-adv', 'ADV:willingly-type'))}
            </div>

            {/* B-L4: But each day, when [A-nom] walks to the [dest] */}
            <div className="mb-3" style={hc(4) ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                              hc(4), <T>But each </T>)}
              {tok(chordForFixed(lk(4), 'day', m),                       hc(4), <T>day, when </T>)}
              {tok(undefined,                                              hc(4), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                              hc(4), <T> walks to the </T>)}
              {tok(chordForSlot(lk(4), 'B-L4-destination', m),           hc(4), slot('B-L4-destination', 'NOUN:destination'))}
            </div>

            {/* B-L5: [A-nom] looks straight ahead, not at [B-nom] */}
            <div className="mb-3" style={hc(5) ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                              hc(5), <P>{pronounA.nominative}</P>)}
              {tok(chordForFixed(lk(5), 'looks', m),                     hc(5), <T> looks straight ahead, not at </T>)}
              {tok(chordForPronoun(lk(5), 'pronoun-B-nom', m),           hc(5), <P>{pronounB.nominative}</P>)}
            </div>
          </section>
        )
      })()}

      {/* ── A3 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a3ChordMap
        const hc = (l: string) => hasChords(l, m)
        const interlude = chordForInterlude('A-L3', m)
        const interlude0 = chordForInterlude('A-L4', m, 0)
        const interlude1 = chordForInterlude('A-L4', m, 1)
        const interlude2 = chordForInterlude('A-L4', m, 2)
        return (
          <section>
            <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">A3</p>

            {/* A3-L1: [adj] and [adj] and [phrase] — 1-syl adjs include trailing " and" */}
            <div className="mb-3" style={hc('A-L1') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(chordForSlot('A-L1', 'A-L1-adj1', m), hc('A-L1'), slot('A-L1-adj1', 'ADJ'))}
              {tok(undefined,                              hc('A-L1'), slot('A-L1-adj2', 'ADJ'))}
              {tok(undefined,                              hc('A-L1'), slot('A-L1-phrase', 'ADJ-PHRASE'))}
            </div>

            {/* A3-L2: The [noun] from [place] goes [verb] */}
            <div className="mb-3" style={hc('A-L2') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                    hc('A-L2'), <T>The </T>)}
              {tok(chordForSlot('A-L2', 'A-L2-noun', m),       hc('A-L2'), slot('A-L2-noun', 'NOUN:person-A'))}
              {tok(undefined,                                    hc('A-L2'), <T> from </T>)}
              {tok(undefined,                                    hc('A-L2'), slot('A-L2-place', 'PLACE'))}
              {tok(undefined,                                    hc('A-L2'), <T> goes </T>)}
              {tok(undefined,                                    hc('A-L2'), slot('A-L2-verb', 'VERB:motion'))}
            </div>

            {/* A3-L3: And when [A-nom] passes, [B-nom] smiles, but [A-nom] doesn't see */}
            <div className="mb-3" style={hc('A-L3') ? { paddingTop: CHORD_HEIGHT } : undefined}>
              {tok(undefined,                                      hc('A-L3'), <T>And </T>)}
              {tok(chordForFixed('A-L3', 'when', m),             hc('A-L3'), <T>when </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> passes, </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounB.nominative}</P>)}
              {tok(chordForFixed('A-L3', 'smiles', m),           hc('A-L3'), <T> smiles, but </T>)}
              {tok(undefined,                                      hc('A-L3'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L3'), <T> doesn't </T>)}
              {tok(chordForFixed('A-L3', 'see', m),              hc('A-L3'), <T>see</T>)}
              {interlude && <ChordedToken chord={interlude} />}
            </div>

            {/* A3-L4: [A-nom] just doesn't see, no [A-nom] just doesn't see + final chord */}
            <div className="mb-3 overflow-x-auto" style={hc('A-L4') ? { paddingTop: CHORD_HEIGHT, whiteSpace: 'nowrap' } : undefined}>
              {tok(undefined,                                      hc('A-L4'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L4'), <T> just doesn't </T>)}
              {tok(chordForFixed('A-L4', 'see', m, 0),           hc('A-L4'), <T>see</T>)}
              {interlude0 && <ChordedToken chord={interlude0} />}
              {tok(undefined,                                      hc('A-L4'), <T> no </T>)}
              {tok(undefined,                                      hc('A-L4'), <P>{pronounA.nominative}</P>)}
              {tok(undefined,                                      hc('A-L4'), <T> just doesn't </T>)}
              {tok(chordForFixed('A-L4', 'see', m, 1),           hc('A-L4'), <T>see</T>)}
              {interlude1 && <ChordedToken chord={interlude1} />}
              {interlude2 && <ChordedToken chord={interlude2} />}
            </div>
          </section>
        )
      })()}

    </div>
  )
}

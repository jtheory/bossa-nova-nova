import { SlotWord } from './SlotWord'
import { ChordedToken } from './ChordedToken'
import type { ChordView } from './ChordedToken'
import { adjText, pluralVerb } from '../lib/song'
import type { SlotValues } from '../types/generation'
import type { PronounSet } from '../types/schema'
import type { ChordMap } from '../types/chordMap'
import type { ChordVoicing } from './ChordDiagram'

interface LyricDisplayProps {
  slots: SlotValues
  pronounA: PronounSet
  pronounB: PronounSet
  editingSlot: string | null
  kept: ReadonlySet<string>
  onEdit?: (slotId: string, el: HTMLElement) => void  // omitted when read-only
  chordView: ChordView
  a1ChordMap?: ChordMap
  a2ChordMap?: ChordMap
  a3ChordMap?: ChordMap
  bChordMap?: ChordMap
}

function T({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

function P({ children, start }: { children: string; start?: boolean }) {
  return <>{start ? children[0]!.toUpperCase() + children.slice(1) : children}</>
}

export function LyricDisplay({
  slots, pronounA, pronounB, editingSlot, kept, onEdit, chordView, a1ChordMap = {}, a2ChordMap = {}, a3ChordMap = {}, bChordMap = {},
}: LyricDisplayProps) {
  // Verb agreement: "she passes" but "they pass"
  const vA = (singular: string, plural: string) => pronounA.nominative === 'they' ? plural : singular
  const vB = (singular: string, plural: string) => pronounB.nominative === 'they' ? plural : singular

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

  function slot(id: string, opts: { start?: boolean; show?: (value: string) => string } = {}) {
    const value = slots[id] ?? ''
    return (
      <SlotWord
        slotId={id}
        text={opts.show ? opts.show(value) : value}
        start={opts.start}
        editing={editingSlot === id}
        kept={kept.has(id)}
        onEdit={onEdit}
      />
    )
  }

  function tok(chord: ChordVoicing | undefined, content: React.ReactNode) {
    return chord ? <ChordedToken chord={chord} view={chordView}>{content}</ChordedToken> : content
  }
  function rest(chord: ChordVoicing | undefined) {
    return chord && <ChordedToken chord={chord} view={chordView} />
  }

  return (
    <div className={`lyrics lyrics-${chordView}`}>

      {/* ── A1 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a1ChordMap
        const interlude = chordForInterlude('A-L3', m)
        return (
          <section className="verse">
            <h2 className="verse-name">Verse 1</h2>

            {/* A1-L1: [adj] and [adj] and [phrase] — 1-syl adjs include trailing " and" */}
            <div className="line">
              {tok(chordForSlot('A-L1', 'A-L1-adj1', m), slot('A-L1-adj1', { start: true, show: adjText }))}{' '}
              {slot('A-L1-adj2', { show: adjText })}{' '}
              {slot('A-L1-phrase')}
            </div>

            {/* A1-L2: The [noun] from [place] goes [verb] */}
            <div className="line">
              <T>The </T>
              {tok(chordForSlot('A-L2', 'A-L2-noun', m), slot('A-L2-noun'))}
              <T> from </T>
              {slot('A-L2-place')}
              <T> goes </T>
              {slot('A-L2-verb')}
            </div>

            {/* A1-L3: And when [A-nom] passes, each one [A-nom] passes goes, [excl] */}
            <div className="line">
              <T>And </T>
              {tok(chordForFixed('A-L3', 'when', m), <T>when </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('passes', 'pass')}, each </T>
              {tok(chordForFixed('A-L3', 'one', m), <T>one </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('passes', 'pass')} goes, </T>
              <span className="held">
                {tok(chordForSlot('A-L3', 'A-L3-excl', m), slot('A-L3-excl'))}
                {rest(interlude)}
              </span>
            </div>
          </section>
        )
      })()}

      {/* ── A2 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a2ChordMap
        const interlude = chordForInterlude('A-L3', m)
        return (
          <section className="verse">
            <h2 className="verse-name">Verse 2</h2>

            {/* A2-L1: When [A-nom] [verb], [A-nom]'s like a [dance] */}
            <div className="line">
              {tok(chordForFixed('A-L1', 'When', m), <T>When </T>)}
              <P>{pronounA.nominative}</P>
              {tok(chordForSlot('A-L1', 'A2-L1-verb', m), <T> </T>)}
              {slot('A2-L1-verb', { show: v => vA(v, pluralVerb(v)) })}
              <T>, </T>
              <P>{pronounA.nominative}</P>
              <T>{vA("'s like", "'re like")} a </T>
              {tok(chordForSlot('A-L1', 'A2-L1-dance', m), slot('A2-L1-dance'))}
            </div>

            {/* A2-L2: That [verb] so [adj] and [verb] so [adv] */}
            <div className="line">
              <T>That </T>
              {tok(chordForSlot('A-L2', 'A2-L2-verb1', m), slot('A2-L2-verb1'))}
              <T> so </T>
              {tok(chordForSlot('A-L2', 'A2-L2-adj', m), slot('A2-L2-adj'))}
              <T> and </T>
              {tok(chordForSlot('A-L2', 'A2-L2-verb2', m), slot('A2-L2-verb2'))}
              <T> so </T>
              {tok(chordForSlot('A-L2', 'A2-L2-adv', m), slot('A2-L2-adv'))}
            </div>

            {/* A2-L3: That when [A-nom] passes, each one [A-nom] passes goes, [excl] */}
            <div className="line">
              <T>That </T>
              {tok(chordForFixed('A-L3', 'when', m), <T>when </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('passes', 'pass')}, each </T>
              {tok(chordForFixed('A-L3', 'one', m), <T>one </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('passes', 'pass')} goes, </T>
              <span className="held">
                {tok(chordForSlot('A-L3', 'A-L3-excl', m), slot('A-L3-excl'))}
                {rest(interlude)}
              </span>
            </div>
          </section>
        )
      })()}

      {/* ── B ───────────────────────────────────────────────────────── */}
      {(() => {
        const m = bChordMap
        const lk = (n: number) => `B-L${n}`
        return (
          <section className="verse">
            <h2 className="verse-name">Bridge</h2>

            {/* B-L1: Oh, but [B-nom] watches so [adv] */}
            <div className="line">
              {tok(chordForFixed(lk(1), 'Oh', m), <T>Oh,</T>)}
              <T> but </T>
              <P>{pronounB.nominative}</P>
              <T> {vB('watches', 'watch')} so </T>
              {tok(chordForSlot(lk(1), 'B-L1-adv', m), slot('B-L1-adv'))}
            </div>

            {/* B-L2: How can [B-nom] tell [A-obj] [B-nom] loves [A-obj] */}
            <div className="line">
              {tok(chordForFixed(lk(2), 'How', m), <T>How can </T>)}
              <P>{pronounB.nominative}</P>
              <T> tell </T>
              <P>{pronounA.objective}</P>
              <T> </T>
              <P>{pronounB.nominative}</P>
              {' '}{tok(chordForFixed(lk(2), 'loves', m), <T>{vB('loves', 'love')} </T>)}
              <P>{pronounA.objective}</P>
            </div>

            {/* B-L3: Yes, [B-nom] would give [B-poss] heart [adv] */}
            <div className="line">
              {tok(chordForFixed(lk(3), 'Yes', m), <T>Yes, </T>)}
              <P>{pronounB.nominative}</P>
              <T> would give </T>
              <P>{pronounB.possessive}</P>
              <T> heart </T>
              {tok(chordForSlot(lk(3), 'B-L3-adv', m), slot('B-L3-adv'))}
            </div>

            {/* B-L4: But each day, when [A-nom] walks to the [dest] */}
            <div className="line">
              <T>But each </T>
              {tok(chordForFixed(lk(4), 'day', m), <T>day, when </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('walks', 'walk')} to the </T>
              {tok(chordForSlot(lk(4), 'B-L4-destination', m), slot('B-L4-destination'))}
            </div>

            {/* B-L5: [A-nom] looks straight ahead, not at [B-nom] */}
            <div className="line">
              <P start>{pronounA.nominative}</P>
              {' '}{tok(chordForFixed(lk(5), 'looks', m), <T>{vA('looks', 'look')}</T>)}
              <T> straight ahead, not at </T>
              {tok(chordForPronoun(lk(5), 'pronoun-B-nom', m), <P>{pronounB.nominative}</P>)}
            </div>
          </section>
        )
      })()}

      {/* ── A3 ──────────────────────────────────────────────────────── */}
      {(() => {
        const m = a3ChordMap
        const interlude = chordForInterlude('A-L3', m)
        const interlude0 = chordForInterlude('A-L4', m, 0)
        const interlude1 = chordForInterlude('A-L4', m, 1)
        const interlude2 = chordForInterlude('A-L4', m, 2)
        return (
          <section className="verse">
            <h2 className="verse-name">Last verse</h2>

            {/* A3-L1: [adj] and [adj] and [phrase] — 1-syl adjs include trailing " and" */}
            <div className="line">
              {tok(chordForSlot('A-L1', 'A-L1-adj1', m), slot('A-L1-adj1', { start: true, show: adjText }))}{' '}
              {slot('A-L1-adj2', { show: adjText })}{' '}
              {slot('A-L1-phrase')}
            </div>

            {/* A3-L2: The [noun] from [place] goes [verb] */}
            <div className="line">
              <T>The </T>
              {tok(chordForSlot('A-L2', 'A-L2-noun', m), slot('A-L2-noun'))}
              <T> from </T>
              {slot('A-L2-place')}
              <T> goes </T>
              {slot('A-L2-verb')}
            </div>

            {/* A3-L3: And when [A-nom] passes, [B-nom] smiles, but [A-nom] doesn't see */}
            <div className="line">
              <T>And </T>
              {tok(chordForFixed('A-L3', 'when', m), <T>when </T>)}
              <P>{pronounA.nominative}</P>
              <T> {vA('passes', 'pass')}, </T>
              <P>{pronounB.nominative}</P>
              {' '}{tok(chordForFixed('A-L3', 'smiles', m), <T>{vB('smiles', 'smile')},</T>)}
              <T> but </T>
              <P>{pronounA.nominative}</P>
              <T> {vA("doesn't", "don't")} </T>
              <span className="held">
                {tok(chordForFixed('A-L3', 'see', m), <T>see</T>)}
                {rest(interlude)}
              </span>
            </div>

            {/* A3-L4: [A-nom] just doesn't see, no [A-nom] just doesn't see + final chord */}
            <div className="line">
              <P start>{pronounA.nominative}</P>
              <T> just {vA("doesn't", "don't")} </T>
              <span className="held">
                {tok(chordForFixed('A-L4', 'see', m, 0), <T>see</T>)}
                {rest(interlude0)}
              </span>
              <T> no </T>
              <P>{pronounA.nominative}</P>
              <T> just {vA("doesn't", "don't")} </T>
              <span className="held">
                {tok(chordForFixed('A-L4', 'see', m, 1), <T>see</T>)}
                {rest(interlude1)}
                {rest(interlude2)}
              </span>
            </div>
          </section>
        )
      })()}

    </div>
  )
}

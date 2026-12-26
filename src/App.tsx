import { useCallback, useEffect, useState } from 'react'
import type { PronounLabel } from './types/schema'
import { PRONOUNS } from './types/schema'
import {
  DEFAULT_SONG, MAX_DEDICATION, decodeSong, encodeSong, setPeople, setWord, shuffle, songTitle,
} from './lib/song'
import type { Song } from './lib/song'
import { Choice } from './components/Choice'
import { ChordDiagram } from './components/ChordDiagram'
import type { ChordView } from './components/ChordedToken'
import { LyricDisplay } from './components/LyricDisplay'
import { Wave } from './components/Wave'
import { WordPicker } from './components/WordPicker'
import { BOSSA_CHORDS, B_CHORDS, A1_CHORD_MAP, A2_CHORD_MAP, A3_CHORD_MAP, B_CHORD_MAP } from './data/chords'

const PEOPLE: { value: PronounLabel; label: string }[] = [
  { value: 'she', label: 'She' },
  { value: 'he', label: 'He' },
  { value: 'they', label: 'They' },
]
const CHORD_VIEWS: { value: ChordView; label: string }[] = [
  { value: 'shapes', label: 'Shapes' },
  { value: 'names', label: 'Names' },
  { value: 'off', label: 'Off' },
]

// Links made with "Copy link" open as a finished song; the maker's own address
// bar and saved copy open for editing.
const READ_FLAG = 'read=1'
const STORAGE_KEY = 'bossa-nova-nova:song'

function storage(action: (s: Storage) => string | null | void): string | null {
  try { return action(localStorage) ?? null } catch { return null } // blocked in some private modes
}

function load(): { song: Song; reading: boolean } {
  const linked = decodeSong(location.hash)
  if (linked) return { song: linked, reading: location.hash.includes(READ_FLAG) }
  const saved = storage(s => s.getItem(STORAGE_KEY))
  return { song: (saved && decodeSong(saved)) || DEFAULT_SONG, reading: false }
}

export default function App() {
  const [{ song, reading }, setState] = useState(load)
  const [previous, setPrevious] = useState<Song | null>(null) // before the last shuffle
  const [chordView, setChordView] = useState<ChordView>('shapes')
  const [editing, setEditing] = useState<{ slotId: string; anchor: HTMLElement } | null>(null)
  const [copied, setCopied] = useState(false)
  const title = songTitle(song)

  function update(next: Song, undoTo: Song | null = null) {
    setState({ song: next, reading: false })
    setPrevious(undoTo)
    setCopied(false)
    const encoded = encodeSong(next)
    history.replaceState(null, '', `#${encoded}`)
    storage(s => s.setItem(STORAGE_KEY, encoded))
  }

  useEffect(() => { document.title = `${title} (bossa nova nova)` }, [title])

  // Pasting another song's link into the same tab only changes the hash
  useEffect(() => {
    const onHash = () => { setState(load()); setEditing(null); setPrevious(null) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const closePicker = useCallback(() => setEditing(null), [])

  async function copyLink() {
    const url = `${location.origin}${location.pathname}#${encodeSong(song)}&${READ_FLAG}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      window.prompt('Copy this link to your song:', url)
    }
  }

  const chordChoice = (
    <Choice label="Chords" value={chordView} options={CHORD_VIEWS} onChange={setChordView} />
  )
  const printButton = <button type="button" className="button" onClick={() => window.print()}>Print</button>

  return (
    <>
      <Wave />
      <header className="controls">
        {reading ? (
          <div className="row">
            {chordChoice}
            <div className="actions">
              {printButton}
              <button type="button" className="button button-main" onClick={() => update(song)}>Make your own version</button>
            </div>
          </div>
        ) : (
          <>
            <p className="intro">
              Write a bossa nova about two people: one walks by, the other can only watch.
            </p>
            <div className="row">
              <Choice label="Who walks by?" value={song.personA} options={PEOPLE}
                onChange={personA => update(setPeople(song, { personA }))} />
              <Choice label="Who watches?" value={song.personB} options={PEOPLE}
                onChange={personB => update(setPeople(song, { personB }))} />
              {chordChoice}
            </div>
            <div className="row">
              <p className="hint">Tap any red word to change it.</p>
              <div className="actions">
                {previous && <button type="button" className="text-button" onClick={() => update(previous)}>Undo shuffle</button>}
                <button type="button" className="button" onClick={() => { setEditing(null); update(shuffle(song), song) }}>Shuffle words</button>
                {printButton}
                <button type="button" className="button button-main" onClick={copyLink}>
                  <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
                </button>
              </div>
            </div>
          </>
        )}
      </header>

      <main className="sheet">
        <h1>{title}</h1>
        {reading
          ? song.dedication && <p className="dedication">For {song.dedication}</p>
          : (
            <label className={`dedication${song.dedication ? '' : ' dedication-empty'}`}>
              For{' '}
              <input
                value={song.dedication}
                maxLength={MAX_DEDICATION}
                placeholder="someone’s name"
                autoComplete="off"
                onChange={e => update({ ...song, dedication: e.target.value })}
              />
            </label>
          )}

        <LyricDisplay
          slots={song.slots}
          pronounA={PRONOUNS[song.personA]}
          pronounB={PRONOUNS[song.personB]}
          editingSlot={editing?.slotId ?? null}
          kept={new Set(song.kept)}
          onEdit={reading ? undefined : (slotId, anchor) => setEditing({ slotId, anchor })}
          chordView={chordView}
          a1ChordMap={A1_CHORD_MAP}
          a2ChordMap={A2_CHORD_MAP}
          a3ChordMap={A3_CHORD_MAP}
          bChordMap={B_CHORD_MAP}
        />

        {chordView === 'names' && (
          <section className="shapes" aria-label="Chord shapes">
            {[...BOSSA_CHORDS, ...B_CHORDS].map((chord, i) => (
              <ChordDiagram key={`${chord.name}-${i}`} voicing={chord} width={76} />
            ))}
          </section>
        )}

        {editing && !reading && (
          <WordPicker
            key={editing.slotId}
            slotId={editing.slotId}
            anchor={editing.anchor}
            song={song}
            onChange={(slotId, value) => update(setWord(song, slotId, value))}
            onKeep={(slotId, keep) => update({
              ...song,
              kept: keep ? [...song.kept, slotId] : song.kept.filter(id => id !== slotId),
            })}
            onClose={closePicker}
          />
        )}
      </main>
    </>
  )
}

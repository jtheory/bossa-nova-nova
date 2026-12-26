import { useEffect, useRef } from 'react'
import { SVGuitarChord, ChordStyle } from 'svguitar'
import type { Finger, Barre } from 'svguitar'

// Finger labels: T=thumb, 1=index, 2=middle, 3=ring, 4=pinky
// strings[] and fingers[] are ordered low E → high e (we reverse internally for svguitar)
export interface ChordVoicing {
  name: string
  strings: (number | 'x')[]  // 6 values: fret number, 0=open, 'x'=muted
  fingers: (string | null)[] // 6 values: finger label or null
  barre?: Barre
  startFret?: number
  frets?: number             // number of fret rows to display (default 3)
}

interface ChordDiagramProps {
  voicing: ChordVoicing
  width?: number
}

export function ChordDiagram({ voicing, width = 160 }: ChordDiagramProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    ref.current.innerHTML = ''

    // svguitar: string 1 = high e, string 6 = low E
    // Our input is low E → high e, so reverse before mapping
    const revStrings = [...voicing.strings].reverse()
    const revFingers = [...voicing.fingers].reverse()

    // svguitar finger fret numbers are relative to `position` (startFret).
    // e.g. if position=3 and the absolute fret is 4, pass fret 2 (4 - 3 + 1).
    const startFret = voicing.startFret ?? 1
    const fingers: Finger[] = revStrings.map((fret, i) => {
      const svgString = i + 1
      const label = revFingers[i]
      if (fret === 'x') {
        return [svgString, 'x'] satisfies Finger
      }
      const relativeFret = typeof fret === 'number' && fret > 0
        ? fret - startFret + 1
        : fret  // 0 = open string, stays as-is
      return label
        ? [svgString, relativeFret, label] satisfies Finger
        : [svgString, relativeFret] satisfies Finger
    })

    const fretCount = voicing.frets ?? 3

    new SVGuitarChord(ref.current)
      .chord({
        fingers,
        barres: voicing.barre ? [voicing.barre] : [],
        position: voicing.startFret ?? 1,
        title: voicing.name,
      })
      .configure({
        strings: 6,
        frets: fretCount,
        style: ChordStyle.normal,
        color: '#1c1917',
        fretLabelFontSize: 42,
        titleFontSize: 46,
        fingerSize: 0.95,
        fingerTextSize: 34,
      })
      .draw()

    // Scale the SVG down to target width
    const svg = ref.current.querySelector('svg')
    if (svg) {
      const w = svg.getAttribute('width') ?? '200'
      const h = svg.getAttribute('height') ?? '240'
      if (!svg.getAttribute('viewBox')) {
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      }
      // Trim svguitar's empty space above and below, so shapes sit close to the lyric
      const [x, , boxWidth] = svg.getAttribute('viewBox')!.split(' ')
      const { y, height } = svg.getBBox()
      svg.setAttribute('viewBox', `${x} ${y - 4} ${boxWidth} ${height + 8}`)
      svg.setAttribute('width', String(width))
      svg.removeAttribute('height')
      svg.style.width = `${width}px`
      svg.style.height = 'auto'
    }
  }, [voicing, width])

  return <span ref={ref} className="inline-block" role="img" aria-label={voicing.name} />
}

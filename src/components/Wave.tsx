// The black-and-white wave of the Copacabana promenade. Drawn as SVG rather
// than a CSS background so that it survives printing.
const STEP = 5
const PERIOD = 100
const BANDS = 3
const BAND = 22
const HEIGHT = BANDS * BAND + 8 // room for the last crest

const edge = (y: number, phase: number) =>
  Array.from({ length: PERIOD / STEP + 1 }, (_, i) => {
    const x = i * STEP
    return `${x},${(y + 8 * Math.sin((x / PERIOD) * 2 * Math.PI + phase)).toFixed(1)}`
  })

const bands = Array.from({ length: BANDS }, (_, i) => {
  const y = i * BAND + 9
  return [...edge(y, 0), ...edge(y + BAND / 2, 1.1).reverse()].join(' ')
})

export function Wave() {
  return (
    <svg className="wave" aria-hidden="true" width="100%" height={HEIGHT}>
      <defs>
        <pattern id="wave" width={PERIOD} height={HEIGHT} patternUnits="userSpaceOnUse">
          {bands.map(points => <polygon key={points} points={points} />)}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wave)" />
    </svg>
  )
}

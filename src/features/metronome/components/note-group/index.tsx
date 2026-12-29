// Distância entre as notas, e onde fica cada haste, no desenho de 25 de altura.
const GAP = 9
const STEM = 6.4

type Props = {
  /** Quantas notas dividem o tempo. Três formam uma tercina. */
  count: number
  /** Quantas barras ligam as notas: uma na colcheia, duas na semicolcheia. */
  beams: number
}

/** O desenho das figuras que cabem em um tempo. */
export function NoteGroup({ count, beams }: Props) {
  const span = GAP * (count - 1)
  const width = span + 9
  const levels = Array.from({ length: beams }, (_, i) => 6 + i * 4.5)
  return (
    <svg
      width={width}
      height="25"
      viewBox={`0 0 ${width} 25`}
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${i * GAP})`}>
          <ellipse cx="4" cy="21" rx="3.6" ry="2.7" transform="rotate(-20 4 21)" />
          <rect x={STEM} y="6" width="1.4" height="15" />
        </g>
      ))}
      {levels.map((y) => (
        <rect key={y} x={STEM} y={y} width={span + 1.4} height="2.8" />
      ))}
      {count === 3 && (
        <text x={STEM + span / 2} y="4.5" fontSize="8" fontWeight="700" textAnchor="middle">
          3
        </text>
      )}
    </svg>
  )
}

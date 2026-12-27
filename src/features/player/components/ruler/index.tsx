import type { Bar, BarLayout } from '../../utils/bars'
import './ruler.css'

type Props = { layout: BarLayout; duration: number }

/** Os compassos da música. O desenho usa segundos na horizontal e pixels na vertical. */
export function Ruler({ layout, duration }: Props) {
  return (
    <div className="ruler" aria-hidden="true">
      {layout.labels.map(({ number, time }) => (
        <span key={number} style={{ left: `${(time / duration) * 100}%` }}>
          {number}
        </span>
      ))}
      <svg viewBox={`0 0 ${duration} 14`} preserveAspectRatio="none">
        <path className="ruler-ticks" d={marks(layout.ticks, 6)} />
        <path className="ruler-lines" d={marks(layout.lines, 14)} />
      </svg>
    </div>
  )
}

/** Traços de baixo para cima. */
function marks(bars: Bar[], height: number): string {
  return bars.map(({ time }) => `M${time} 14v${-height}`).join('')
}

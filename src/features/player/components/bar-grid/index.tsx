import type { Bar } from '../../utils/bars'
import type { TempoStretch } from '../../utils/tempo'
import './bar-grid.css'

type Props = { lines: Bar[]; stretches: TempoStretch[]; duration: number }

/** Continua a régua sobre as ondas. As listras cobrem os trechos sem BPM. */
export function BarGrid({ lines, stretches, duration }: Props) {
  const percent = (time: number) => `${(time / duration) * 100}%`
  const changes = stretches.slice(1).map(({ start }) => start)

  return (
    <div className="bar-grid" aria-hidden="true">
      {stretches
        .filter(({ bpm }) => bpm === null)
        .map(({ start, end }) => (
          <div key={start} style={{ left: percent(start), width: percent(end - start) }} />
        ))}
      <svg viewBox={`0 0 ${duration} 1`} preserveAspectRatio="none">
        <path className="bar-grid-lines" d={verticals(lines.map(({ time }) => time))} />
        <path className="bar-grid-changes" d={verticals(changes)} />
      </svg>
    </div>
  )
}

function verticals(times: number[]): string {
  return times.map((time) => `M${time} 0v1`).join('')
}

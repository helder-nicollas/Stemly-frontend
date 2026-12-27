import { Tooltip } from '../../../../components/tooltip/tooltip'
import { formatDuration } from '../../../../helpers/format'
import type { TempoStretch } from '../../utils/tempo'
import './tempo-header.css'

type Props = {
  stretches: TempoStretch[]
  duration: number
  onSeek: (fraction: number) => void
}

/** Os trechos da música, cada um com o seu BPM. Clicar leva ao começo do trecho. */
export function TempoHeader({ stretches, duration, onSeek }: Props) {
  return (
    <ul className="tempo-header" aria-label="Andamento">
      {stretches.map(({ start, end, bpm }) => {
        const name = bpm === null ? 'BPM indefinido' : `${bpm} BPM`
        const text = `${name}, de ${formatDuration(start)} a ${formatDuration(end)}`
        return (
          <li key={start} style={{ flexGrow: end - start }}>
            <Tooltip text={text}>
              <button
                type="button"
                aria-label={text}
                data-loose={bpm === null || undefined}
                onClick={() => onSeek(start / duration)}
              >
                <span className="tempo-name">{name}</span>
                <span className="tempo-short">{bpm ?? '?'}</span>
              </button>
            </Tooltip>
          </li>
        )
      })}
    </ul>
  )
}

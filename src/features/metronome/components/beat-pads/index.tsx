import type { CSSProperties } from 'react'
import { useCurrentBeat } from '../../hooks/use-current-beat'
import type { MetronomeEngine } from '../../services/metronome-engine'
import { type Accent, nextAccent } from '../../utils/settings'
import './beat-pads.css'

const ACCENT_NAMES: Record<Accent, string> = { strong: 'forte', normal: 'normal', mute: 'mudo' }

// No celular, mais tempos do que isso ocupam duas linhas.
const MAX_IN_ROW = 8

type Props = {
  engine: MetronomeEngine
  isPlaying: boolean
  accents: Accent[]
  onChange: (accents: Accent[]) => void
}

/** Os tempos da contagem. O que está soando acende, e tocar em um muda a força dele. */
export function BeatPads({ engine, isPlaying, accents, onChange }: Props) {
  const current = useCurrentBeat(engine, isPlaying)
  const count = accents.length
  const columns = {
    '--columns': count,
    '--columns-small': count > MAX_IN_ROW ? Math.ceil(count / 2) : count,
  } as CSSProperties

  return (
    <div className="beat-pads" role="group" aria-label="Tempos">
      <div className="beat-pads-row" style={columns}>
        {accents.map((accent, i) => (
          <button
            // Os tempos não mudam de ordem, então a posição identifica cada um.
            key={i}
            type="button"
            aria-label={`Tempo ${i + 1}: ${ACCENT_NAMES[accent]}`}
            data-accent={accent}
            data-current={i === current || undefined}
            onClick={() => onChange(accents.with(i, nextAccent(accent)))}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <small>Toque em um tempo para deixá-lo forte, normal ou mudo</small>
    </div>
  )
}

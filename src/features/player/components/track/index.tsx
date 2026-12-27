import { Download } from 'lucide-react'
import { type CSSProperties, type MouseEvent, memo } from 'react'
import { Button } from '../../../../components/button/button'
import { Slider } from '../../../../components/slider/slider'
import { Toggle } from '../../../../components/toggle/toggle'
import { Tooltip } from '../../../../components/tooltip/tooltip'
import { formatDuration } from '../../../../helpers/format'
import { stemInfo } from '../../utils/stems'
import './track.css'

export type TrackState = { volume: number; isMuted: boolean; isSolo: boolean }

type Props = {
  type: string
  peaks: number[]
  duration: number
  state: TrackState
  isAudible: boolean
  downloadUrl: string
  onChange: (type: string, change: Partial<TrackState>) => void
  onSeek: (fraction: number) => void
}

export const Track = memo(function Track({
  type,
  peaks,
  duration,
  state,
  isAudible,
  downloadUrl,
  onChange,
  onSeek,
}: Props) {
  const { label, color } = stemInfo(type)
  const percent = `${Math.round(state.volume * 100)}%`

  /** Mostra o tempo sob o mouse. Mexe direto no elemento, para não renderizar de novo. */
  function handleWaveMove(event: MouseEvent<HTMLElement>) {
    const wave = event.currentTarget
    const fraction = positionIn(event)
    wave.style.setProperty('--pointer', `${fraction * 100}%`)
    wave.dataset.time = formatDuration(fraction * duration)
  }

  return (
    <section
      className="track"
      aria-label={label}
      data-silent={!isAudible || undefined}
      style={{ '--color': color } as CSSProperties}
    >
      <div className="track-controls">
        <h2>{label}</h2>
        <Tooltip text="Mudo">
          <Toggle
            variant="red"
            aria-label="Mudo"
            pressed={state.isMuted}
            onPressedChange={(isMuted) => onChange(type, { isMuted })}
          >
            M
          </Toggle>
        </Tooltip>
        <Tooltip text="Solo">
          <Toggle
            variant="yellow"
            aria-label="Solo"
            pressed={state.isSolo}
            onPressedChange={(isSolo) => onChange(type, { isSolo })}
          >
            S
          </Toggle>
        </Tooltip>
        <Button asChild variant="icon" tooltip="Baixar em WAV">
          <a href={downloadUrl} aria-label={`Baixar ${label} em WAV`}>
            <Download size={18} aria-hidden="true" />
          </a>
        </Button>
        <div className="track-volume">
          <Slider
            label={`Volume: ${label}`}
            value={state.volume}
            max={1}
            step={0.01}
            valueText={percent}
            onChange={(volume) => onChange(type, { volume })}
          />
          <span aria-hidden="true">{percent}</span>
        </div>
      </div>
      {/* Atalho para o mouse. No teclado, a barra de posição faz o mesmo. */}
      <div
        className="wave"
        onClick={(event) => onSeek(positionIn(event))}
        onMouseMove={handleWaveMove}
      >
        <Wave peaks={peaks} />
        <div className="wave-played">
          <Wave peaks={peaks} />
        </div>
      </div>
    </section>
  )
})

function positionIn(event: MouseEvent): number {
  const box = event.currentTarget.getBoundingClientRect()
  return Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1)
}

function Wave({ peaks }: { peaks: number[] }) {
  const path = peaks
    .map((peak, i) => {
      const height = Math.max(peak * 96, 1.5)
      return `M${i * 4 + 0.6} ${50 - height / 2}h2.8v${height}h-2.8z`
    })
    .join('')
  return (
    <svg viewBox={`0 0 ${peaks.length * 4} 100`} preserveAspectRatio="none" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

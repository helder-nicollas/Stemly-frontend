import { Download } from 'lucide-react'
import { type CSSProperties, type MouseEvent, memo } from 'react'
import { Button } from '../../components/button/button'
import { stemInfo } from './stems'

export type TrackState = { volume: number; isMuted: boolean; isSolo: boolean }

type Props = {
  type: string
  peaks: number[]
  state: TrackState
  isAudible: boolean
  downloadUrl: string
  onChange: (type: string, change: Partial<TrackState>) => void
  onSeek: (fraction: number) => void
}

export const Track = memo(function Track({
  type,
  peaks,
  state,
  isAudible,
  downloadUrl,
  onChange,
  onSeek,
}: Props) {
  const { label, color } = stemInfo(type)

  function handleWaveClick(event: MouseEvent) {
    const box = event.currentTarget.getBoundingClientRect()
    onSeek((event.clientX - box.left) / box.width)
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
        <Button
          variant="outline"
          aria-pressed={state.isMuted}
          onClick={() => onChange(type, { isMuted: !state.isMuted })}
        >
          Mudo
        </Button>
        <Button
          variant="outline"
          aria-pressed={state.isSolo}
          onClick={() => onChange(type, { isSolo: !state.isSolo })}
        >
          Solo
        </Button>
        <a href={downloadUrl} aria-label={`Baixar ${label} em WAV`} title="Baixar em WAV">
          <Download size={20} aria-hidden="true" />
        </a>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={state.volume}
          aria-label={`Volume: ${label}`}
          onChange={(event) => onChange(type, { volume: Number(event.target.value) })}
        />
      </div>
      {/* Atalho para o mouse. No teclado, a barra de posição faz o mesmo. */}
      <div className="wave" onClick={handleWaveClick}>
        <Wave peaks={peaks} />
        <div className="wave-played">
          <Wave peaks={peaks} />
        </div>
      </div>
    </section>
  )
})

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

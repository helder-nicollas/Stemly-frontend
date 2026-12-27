import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react'
import { type ReactNode, type RefObject, useEffect, useState } from 'react'
import { Button } from '../../../../components/button/button'
import { Slider } from '../../../../components/slider/slider'
import { formatDuration } from '../../../../helpers/format'
import type { StemPlayer } from '../../services/stem-player'
import './transport.css'

const SKIP_SECONDS = 10

type Props = {
  player: StemPlayer
  isPlaying: boolean
  onToggle: () => void
  /** Recebe a posição em --progress, para as ondas avançarem sem renderizar de novo. */
  deckRef: RefObject<HTMLDivElement | null>
  children: ReactNode
}

export function Transport({ player, isPlaying, onToggle, deckRef, children }: Props) {
  const [time, setTime] = useState(0)

  useEffect(() => {
    let frame = 0
    function update() {
      const current = player.currentTime
      setTime(current)
      deckRef.current?.style.setProperty('--progress', `${(current / player.duration) * 100}%`)
      frame = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(frame)
  }, [player, deckRef])

  return (
    <div className="transport">
      <div className="transport-controls">
        <SkipButton player={player} seconds={-SKIP_SECONDS} />
        <Button
          variant="round"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pausar' : 'Tocar'}
          tooltip={isPlaying ? 'Pausar (espaço)' : 'Tocar (espaço)'}
        >
          {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </Button>
        <SkipButton player={player} seconds={SKIP_SECONDS} />
      </div>
      <div className="transport-seek">
        <span>{formatDuration(time)}</span>
        <Slider
          label="Posição na música"
          value={time}
          max={player.duration}
          step={1}
          valueText={`${formatDuration(time)} de ${formatDuration(player.duration)}`}
          onChange={(next) => player.seek(next)}
        />
        <span>{formatDuration(player.duration)}</span>
      </div>
      {children}
    </div>
  )
}

/** Com segundos negativos, volta. O player para nos limites da música. */
function SkipButton({ player, seconds }: { player: StemPlayer; seconds: number }) {
  const label = `${seconds < 0 ? 'Voltar' : 'Avançar'} ${Math.abs(seconds)} segundos`
  const Icon = seconds < 0 ? RotateCcw : RotateCw
  return (
    <Button
      variant="icon"
      onClick={() => player.seek(player.currentTime + seconds)}
      aria-label={label}
      tooltip={label}
    >
      <span className="skip-icon" aria-hidden="true">
        <Icon size={28} strokeWidth={1.75} />
        <span>{Math.abs(seconds)}</span>
      </span>
    </Button>
  )
}

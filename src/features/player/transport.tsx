import { Pause, Play } from 'lucide-react'
import { type ReactNode, type RefObject, useEffect, useState } from 'react'
import { Button } from '../../components/button/button'
import { formatDuration } from '../../helpers/format'
import type { StemPlayer } from './stem-player'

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
      <Button
        variant="round"
        onClick={onToggle}
        aria-label={isPlaying ? 'Pausar' : 'Tocar'}
      >
        {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </Button>
      <span>{formatDuration(time)}</span>
      <input
        type="range"
        min="0"
        max={player.duration}
        step="0.1"
        value={time}
        aria-label="Posição na música"
        aria-valuetext={`${formatDuration(time)} de ${formatDuration(player.duration)}`}
        onChange={(event) => player.seek(Number(event.target.value))}
      />
      <span>{formatDuration(player.duration)}</span>
      {children}
    </div>
  )
}

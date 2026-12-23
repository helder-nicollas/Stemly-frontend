import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DownloadMixButton } from './download-mix-button'
import { Track, type TrackState } from './track'
import { Transport } from './transport'
import { stemUrl } from './use-music'
import type { LoadedPlayer } from './use-stem-player'

type Props = LoadedPlayer & { separationId: string; stems: string[] }

const INITIAL: TrackState = { volume: 1, isMuted: false, isSolo: false }

export function Deck({ player, peaks, separationId, stems }: Props) {
  const deckRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [tracks, setTracks] = useState<Record<string, TrackState>>(() =>
    Object.fromEntries(stems.map((type) => [type, INITIAL])),
  )

  const hasSolo = stems.some((type) => tracks[type].isSolo)
  const isAudible = (type: string) =>
    hasSolo ? tracks[type].isSolo : !tracks[type].isMuted

  // O que se ouve de verdade, já contando mudo e solo.
  const volumes = useMemo(
    () =>
      Object.fromEntries(
        stems.map((type) => {
          const { volume, isMuted, isSolo } = tracks[type]
          return [type, (hasSolo ? isSolo : !isMuted) ? volume : 0]
        }),
      ),
    [stems, tracks, hasSolo],
  )

  useEffect(() => player.setVolumes(volumes), [player, volumes])

  const toggle = useCallback(async () => {
    if (player.isPlaying) player.pause()
    else await player.play()
    setIsPlaying(player.isPlaying)
  }, [player])

  useEffect(() => {
    player.onEnd(() => setIsPlaying(false))
  }, [player])

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      // Em um botão, link ou menu, a barra de espaço já tem outra função.
      const isControl = (event.target as HTMLElement).closest('button, a, [role="menu"]')
      if (event.code !== 'Space' || isControl) return
      event.preventDefault()
      void toggle()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [toggle])

  const changeTrack = useCallback((type: string, change: Partial<TrackState>) => {
    setTracks((current) => ({ ...current, [type]: { ...current[type], ...change } }))
  }, [])

  const seekTo = useCallback(
    (fraction: number) => player.seek(fraction * player.duration),
    [player],
  )

  return (
    <div className="deck" ref={deckRef}>
      {stems.map((type) => (
        <Track
          key={type}
          type={type}
          peaks={peaks[type]}
          duration={player.duration}
          state={tracks[type]}
          isAudible={isAudible(type)}
          downloadUrl={`${stemUrl(separationId, type)}?download=true`}
          onChange={changeTrack}
          onSeek={seekTo}
        />
      ))}
      <Transport player={player} isPlaying={isPlaying} onToggle={toggle} deckRef={deckRef}>
        <DownloadMixButton separationId={separationId} volumes={volumes} />
      </Transport>
    </div>
  )
}

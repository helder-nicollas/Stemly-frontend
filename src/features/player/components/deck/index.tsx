import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRhythm } from '../../hooks/use-rhythm'
import type { LoadedPlayer } from '../../hooks/use-stem-player'
import type { Music } from '../../utils/schemas'
import { stemUrl } from '../../utils/stems'
import { DownloadMixButton } from '../download-mix-button'
import { Metronome } from '../metronome'
import { RepeatToggle } from '../repeat-toggle'
import { Timeline } from '../timeline'
import { Track, type TrackState } from '../track'
import { Transport } from '../transport'
import './deck.css'

type Props = LoadedPlayer & { separationId: string; stems: string[]; music: Music }

const INITIAL: TrackState = { volume: 1, isMuted: false, isSolo: false }

export function Deck({ player, peaks, separationId, stems, music }: Props) {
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

  const { sections, bars } = useRhythm(player, music)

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

  const trackList = (
    <div className="track-list">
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
    </div>
  )

  return (
    <div className="deck" ref={deckRef}>
      <div className="tracks">
        {music.beats?.length ? (
          <Timeline sections={sections} bars={bars} duration={player.duration} onSeek={seekTo}>
            {trackList}
          </Timeline>
        ) : (
          trackList
        )}
        <div className="playhead" aria-hidden="true" />
      </div>
      <div className="">

        <Transport player={player} isPlaying={isPlaying} onToggle={toggle} deckRef={deckRef}>
          <div className="transport-actions">
            <RepeatToggle player={player} />
            <Metronome player={player} music={music} sections={sections} />
            <DownloadMixButton separationId={separationId} volumes={volumes} />
          </div>
        </Transport>
      </div>
    </div>
  )
}

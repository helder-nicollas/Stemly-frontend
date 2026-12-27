import { useEffect, useMemo } from 'react'
import { findSteadyBars } from './bars'
import type { StemPlayer } from './stem-player'
import { findTempoSections, keepSteady } from './tempo'
import type { Music } from './use-music'

/** Acha os trechos de andamento fixo e entrega ao player os cliques que caem neles. */
export function useRhythm(player: StemPlayer, { beats, downbeats }: Music) {
  const { duration } = player
  const sections = useMemo(() => findTempoSections(beats ?? [], duration), [beats, duration])
  const bars = useMemo(() => findSteadyBars(downbeats ?? [], sections), [downbeats, sections])

  useEffect(() => {
    player.setRhythm({
      beats: keepSteady(beats ?? [], sections),
      downbeats: bars.map(({ time }) => time),
    })
  }, [player, beats, bars, sections])

  return { sections, bars }
}

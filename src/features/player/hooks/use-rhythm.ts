import { useEffect, useMemo } from 'react'
import { usePreferences } from '@/hooks/use-preferences'
import type { StemPlayer } from '../services/stem-player'
import { findSteadyBars } from '../utils/bars'
import type { Music } from '../utils/schemas'
import { findTempoSections, keepSteady } from '../utils/tempo'

/** Acha os trechos de andamento fixo e entrega ao player os cliques que caem neles. */
export function useRhythm(player: StemPlayer, { beats, downbeats }: Music) {
  const { duration } = player
  const { clickSound, isDownbeatAccented } = usePreferences()
  const sections = useMemo(() => findTempoSections(beats ?? [], duration), [beats, duration])
  const bars = useMemo(() => findSteadyBars(downbeats ?? [], sections), [downbeats, sections])

  useEffect(() => {
    player.setRhythm(
      {
        beats: keepSteady(beats ?? [], sections),
        downbeats: bars.map(({ time }) => time),
      },
      { sound: clickSound, isDownbeatAccented },
    )
  }, [player, beats, bars, sections, clickSound, isDownbeatAccented])

  return { sections, bars }
}

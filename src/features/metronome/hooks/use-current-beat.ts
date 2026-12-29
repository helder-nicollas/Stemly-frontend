import { useEffect, useState } from 'react'
import type { MetronomeEngine } from '../services/metronome-engine'

/** Olha o motor a cada quadro, mas só renderiza de novo quando o tempo muda. */
export function useCurrentBeat(engine: MetronomeEngine, isPlaying: boolean): number | null {
  const [beat, setBeat] = useState<number | null>(null)

  useEffect(() => {
    if (!isPlaying) return
    let frame = 0
    function update() {
      setBeat(engine.currentBeat)
      frame = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(frame)
  }, [engine, isPlaying])

  return isPlaying ? beat : null
}

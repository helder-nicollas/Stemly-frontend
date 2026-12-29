import { useCallback, useRef } from 'react'
import { addTap, measureBpm } from '../utils/tempo'

/** Descobre o andamento pelos toques da pessoa. O primeiro só começa a contagem. */
export function useTapTempo(onChange: (bpm: number) => void) {
  const tapsRef = useRef<number[]>([])

  return useCallback(() => {
    tapsRef.current = addTap(tapsRef.current, performance.now())
    const bpm = measureBpm(tapsRef.current)
    if (bpm !== null) onChange(bpm)
  }, [onChange])
}

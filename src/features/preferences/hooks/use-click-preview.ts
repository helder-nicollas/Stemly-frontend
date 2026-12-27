import { useCallback, useEffect, useRef } from 'react'
import { type ClickStyle, createClickTrack } from '@/shared/click-track'

// Um compasso de 4/4 a 120 BPM.
const BAR = { beats: [0, 0.5, 1, 1.5], downbeats: [0] }
const BAR_SECONDS = 2

/** Toca um compasso com o mesmo clique do player. Tocar de novo interrompe o anterior. */
export function useClickPreview() {
  const contextRef = useRef<AudioContext | null>(null)

  const stop = useCallback(() => {
    void contextRef.current?.close()
    contextRef.current = null
  }, [])

  useEffect(() => stop, [stop])

  return useCallback(
    (style: ClickStyle, volume: number) => {
      stop()
      const context = new AudioContext()
      const buffer = createClickTrack(context, BAR, BAR_SECONDS, style)
      const source = new AudioBufferSourceNode(context, { buffer })
      source.connect(new GainNode(context, { gain: volume })).connect(context.destination)
      source.start()
      contextRef.current = context
    },
    [stop],
  )
}

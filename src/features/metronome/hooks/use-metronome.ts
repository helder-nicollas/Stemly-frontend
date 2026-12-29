import { useCallback, useEffect, useState } from 'react'
import { MetronomeEngine } from '../services/metronome-engine'
import type { MetronomeSettings } from '../utils/settings'

/** Liga o motor do clique à tela. Sair dela para o som. */
export function useMetronome(settings: MetronomeSettings) {
  const [engine] = useState(() => new MetronomeEngine(settings))
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => engine.configure(settings), [engine, settings])

  useEffect(() => () => engine.close(), [engine])

  // Começa dentro do próprio clique, porque alguns navegadores só liberam o som assim.
  const toggle = useCallback(() => {
    if (engine.isRunning) engine.stop()
    else engine.start()
    setIsPlaying(engine.isRunning)
  }, [engine])

  return { engine, isPlaying, toggle }
}

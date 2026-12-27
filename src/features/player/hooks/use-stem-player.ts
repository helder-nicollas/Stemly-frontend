import { useEffect, useState } from 'react'
import { StemPlayer } from '../services/stem-player'
import { stemUrl } from '../utils/stems'

const WAVE_BARS = 240

export type LoadedPlayer = {
  player: StemPlayer
  peaks: Record<string, number[]>
}

/**
 * Baixa e prepara as faixas, e libera a memória quando a tela fecha. Sem `separationId`,
 * espera: a tela ainda está buscando a música.
 */
export function useStemPlayer(separationId: string | undefined, stems: string[]) {
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState<LoadedPlayer | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const stemsKey = stems.join(',')

  useEffect(() => {
    if (!separationId) return
    const player = new StemPlayer()
    const abort = new AbortController()
    const urls = Object.fromEntries(
      stemsKey.split(',').map((type) => [type, stemUrl(separationId, type)]),
    )
    player
      .load(urls, abort.signal, setProgress)
      .then(() => setLoaded({ player, peaks: player.peaks(WAVE_BARS) }))
      .catch((reason: Error) => {
        if (!abort.signal.aborted) setError(reason)
      })
    return () => {
      abort.abort()
      player.dispose()
      setProgress(0)
      setLoaded(null)
      setError(null)
    }
  }, [separationId, stemsKey])

  return { progress, loaded, error }
}

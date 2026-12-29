import { useCallback, useEffect, useState } from 'react'
import { type MetronomeSettings, parseSettings } from '../utils/settings'

const STORAGE_KEY = 'stemly-metronome'

/** A última configuração usada neste navegador. */
export function useSettings() {
  const [settings, setSettings] = useState(() => parseSettings(readStorage()))

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Com o armazenamento bloqueado, a escolha vale até a página fechar.
    }
  }, [settings])

  const change = useCallback((next: Partial<MetronomeSettings>) => {
    setSettings((current) => ({ ...current, ...next }))
  }, [])

  return { settings, change }
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

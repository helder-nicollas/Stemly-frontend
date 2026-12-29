import { useEffect } from 'react'

/** Mantém a tela do celular acesa. Com ela apagada, o navegador pode calar o som. */
export function useWakeLock(isActive: boolean) {
  useEffect(() => {
    if (!isActive) return
    let isCancelled = false
    let lock: WakeLockSentinel | undefined

    async function request() {
      if (document.hidden) return
      try {
        // Só existe em HTTPS e em navegadores recentes.
        const next = await navigator.wakeLock?.request('screen')
        if (isCancelled) void next?.release()
        else lock = next
      } catch {
        // Com pouca bateria, o aparelho pode recusar. O metrônomo toca do mesmo jeito.
      }
    }

    void request()
    // O navegador solta a trava quando a aba é escondida.
    document.addEventListener('visibilitychange', request)
    return () => {
      isCancelled = true
      document.removeEventListener('visibilitychange', request)
      void lock?.release()
    }
  }, [isActive])
}

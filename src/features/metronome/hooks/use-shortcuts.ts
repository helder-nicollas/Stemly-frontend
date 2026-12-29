import { useEffect } from 'react'

type Shortcuts = { onToggle: () => void; onTap: () => void }

/** Espaço inicia e para. T marca o andamento. */
export function useShortcuts({ onToggle, onTap }: Shortcuts) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      // Segurar a tecla não conta como vários toques, e Ctrl+T é do navegador.
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return
      if (event.code === 'KeyT') onTap()
      // Em um botão, link ou menu, a barra de espaço já tem outra função.
      const isControl = (event.target as HTMLElement).closest('button, a, select, [role="menu"]')
      if (event.code !== 'Space' || isControl) return
      event.preventDefault()
      onToggle()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onToggle, onTap])
}

import { type RefObject, useLayoutEffect, useState } from 'react'

/** A largura do elemento em pixels, atualizada quando a tela muda de tamanho. */
export function useWidth(ref: RefObject<HTMLElement | null>): number {
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return width
}

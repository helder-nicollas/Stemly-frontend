import { Tooltip as RadixTooltip } from 'radix-ui'
import type { ComponentProps, FocusEvent, ReactElement } from 'react'
import './tooltip.css'

type Props = {
  /** Sem texto, só mostra o elemento de dentro. */
  text?: string
  side?: ComponentProps<typeof RadixTooltip.Content>['side']
  children: ReactElement
}

/** Dica curta. Precisa do `Tooltip.Provider`, que está no `main.tsx`. */
export function Tooltip({ text, side, children }: Props) {
  if (!text) return children
  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild onFocus={ignoreMouseFocus}>
        {children}
      </RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          className="tooltip"
          side={side}
          sideOffset={6}
          collisionPadding={8}
        >
          {text}
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  )
}

/** Sem isto, a dica abriria sozinha quando uma janela fecha e devolve o foco. */
function ignoreMouseFocus(event: FocusEvent) {
  if (!event.currentTarget.matches(':focus-visible')) event.preventDefault()
}

import { Popover as RadixPopover } from 'radix-ui'
import type { ReactElement, ReactNode } from 'react'
import './popover.css'

type Props = {
  /** O botão que abre a caixa. */
  trigger: ReactElement
  /** Nome da caixa para leitores de tela. */
  label: string
  children: ReactNode
}

/**
 * Caixa com controles, como sliders. Para uma lista de ações, use o Dropdown: em um menu, as
 * setas do teclado trocam de item, e um slider dentro dele não funcionaria.
 */
export function Popover({ trigger, label, children }: Props) {
  return (
    <RadixPopover.Root>
      <RadixPopover.Trigger asChild>{trigger}</RadixPopover.Trigger>
      <RadixPopover.Portal>
        <RadixPopover.Content
          className="popover"
          aria-label={label}
          side="top"
          align="end"
          sideOffset={10}
          collisionPadding={8}
        >
          {children}
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  )
}

import { DropdownMenu } from 'radix-ui'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import './dropdown.css'

type ContentProps = ComponentProps<typeof DropdownMenu.Content>

type DropdownProps = {
  /** O botão que abre o menu. */
  trigger: ReactElement
  children: ReactNode
  /** Onde o menu abre. Se não couber, o Radix troca de lado. */
  side?: ContentProps['side']
  align?: ContentProps['align']
}

/** O Radix cuida do teclado, do foco, da posição e de fechar ao clicar fora. */
export function Dropdown({ trigger, children, side, align = 'end' }: DropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="dropdown"
          side={side}
          align={align}
          sideOffset={8}
          collisionPadding={8}
        >
          {children}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

type ItemProps = Omit<ComponentProps<typeof DropdownMenu.Item>, 'className'>

/** Para um item que é um link, use `asChild` com um `Link` dentro. */
export function DropdownItem(props: ItemProps) {
  return <DropdownMenu.Item className="dropdown-item" {...props} />
}

export function DropdownSeparator() {
  return <DropdownMenu.Separator className="dropdown-separator" />
}

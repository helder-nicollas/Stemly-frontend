import { DropdownMenu } from 'radix-ui'
import type { ComponentProps, ReactElement, ReactNode } from 'react'
import './dropdown.css'

type DropdownProps = {
  /** O botão que abre o menu. */
  trigger: ReactElement
  children: ReactNode
}

/** O Radix cuida do teclado, do foco, da posição e de fechar ao clicar fora. */
export function Dropdown({ trigger, children }: DropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="dropdown"
          align="end"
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

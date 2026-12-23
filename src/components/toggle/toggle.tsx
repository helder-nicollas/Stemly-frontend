import { Toggle as RadixToggle } from 'radix-ui'
import type { ComponentProps } from 'react'
import './toggle.css'

type Props = Omit<ComponentProps<typeof RadixToggle.Root>, 'className'>

/** Botão que liga e desliga. Use `pressed` e `onPressedChange`. */
export function Toggle(props: Props) {
  return <RadixToggle.Root className="toggle" {...props} />
}

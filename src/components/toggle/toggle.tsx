import { Toggle as RadixToggle } from 'radix-ui'
import type { ComponentProps } from 'react'
import './toggle.css'

type Props = Omit<ComponentProps<typeof RadixToggle.Root>, 'className'> & {
  /** red e yellow têm um tom claro com o botão desligado, e forte com ele ligado. */
  variant?: 'neutral' | 'red' | 'yellow'
}

/** Botão que liga e desliga. Use `pressed` e `onPressedChange`. */
export function Toggle({ variant = 'neutral', ...props }: Props) {
  return <RadixToggle.Root className={`toggle toggle-${variant}`} {...props} />
}

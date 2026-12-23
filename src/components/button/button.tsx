import type { ComponentProps } from 'react'
import './button.css'

type Props = Omit<ComponentProps<'button'>, 'className'> & {
  /**
   * primary: ação principal. quiet: ação discreta. danger: ação sem volta.
   * outline: liga e desliga. icon: ícone discreto. round: ícone em destaque.
   */
  variant?: 'primary' | 'quiet' | 'danger' | 'outline' | 'icon' | 'round'
}

export function Button({ variant = 'primary', type = 'button', ...button }: Props) {
  return <button type={type} className={`button button-${variant}`} {...button} />
}

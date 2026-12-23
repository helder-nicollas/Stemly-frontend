import type { ComponentProps } from 'react'
import './button.css'

type Props = Omit<ComponentProps<'button'>, 'className'> & {
  /** primary: ação principal. quiet: ação discreta. outline: liga e desliga. round: só ícone. */
  variant?: 'primary' | 'quiet' | 'outline' | 'round'
}

export function Button({ variant = 'primary', type = 'button', ...button }: Props) {
  return <button type={type} className={`button button-${variant}`} {...button} />
}

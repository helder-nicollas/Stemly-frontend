import type { LucideIcon } from 'lucide-react'
import { type ComponentProps, useId } from 'react'
import './input.css'

type Props = Omit<ComponentProps<'input'>, 'className'> & {
  label: string
  error?: string
  /** Um desenho no começo do campo, como a lupa de uma busca. */
  icon?: LucideIcon
}

/** Campo de texto com rótulo e mensagem de erro. */
export function Input({ label, error, icon: Icon, ...input }: Props) {
  const id = useId()
  return (
    <div className="input">
      <label htmlFor={id}>{label}</label>
      <div className="input-field">
        {Icon && <Icon size={18} aria-hidden="true" />}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...input}
        />
      </div>
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  )
}

import { type ComponentProps, useId } from 'react'
import './input.css'

type Props = Omit<ComponentProps<'input'>, 'className'> & { label: string; error?: string }

/** Campo de texto com rótulo e mensagem de erro. */
export function Input({ label, error, ...input }: Props) {
  const id = useId()
  return (
    <div className="input">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      {error && <p id={`${id}-error`}>{error}</p>}
    </div>
  )
}

import type { LucideIcon } from 'lucide-react'
import { type ReactNode, useId } from 'react'
import './segmented.css'

type Option<Value extends string> = {
  value: Value
  label: string
  icon?: LucideIcon
  /** Um desenho no lugar do texto, que continua como o nome da opção. */
  content?: ReactNode
}

type Props<Value extends string> = {
  label: string
  options: Option<Value>[]
  value: Value
  onChange: (value: Value) => void
}

/** Escolhe uma entre poucas opções, todas à vista. Para uma lista maior, use o Select. */
export function Segmented<Value extends string>({ label, options, value, onChange }: Props<Value>) {
  const name = useId()
  return (
    <fieldset className="segmented">
      <legend>{label}</legend>
      <div className="segmented-options">
        {options.map(({ value: option, label: text, icon: Icon, content }) => (
          <label key={option} title={content ? text : undefined}>
            <input
              type="radio"
              name={name}
              aria-label={content ? text : undefined}
              checked={option === value}
              onChange={() => onChange(option)}
            />
            {Icon && <Icon size={18} aria-hidden="true" />}
            {content ?? text}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

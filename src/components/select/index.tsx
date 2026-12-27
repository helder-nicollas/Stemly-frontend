import { ChevronDown } from 'lucide-react'
import { type ComponentProps, useId } from 'react'
import './select.css'

type Props<Value extends string> = Omit<
  ComponentProps<'select'>,
  'className' | 'children' | 'value' | 'onChange' | 'multiple'
> & {
  label: string
  /** O texto de cada opção, na ordem em que aparecem. */
  options: Record<Value, string>
  value: Value
  onChange: (value: Value) => void
}

/** Escolhe uma opção de uma lista curta. No celular, abre o seletor do próprio aparelho. */
export function Select<Value extends string>({
  label,
  options,
  onChange,
  ...select
}: Props<Value>) {
  const id = useId()
  return (
    <div className="select">
      <label htmlFor={id}>{label}</label>
      <div className="select-field">
        <select
          id={id}
          {...select}
          onChange={(event) => onChange(event.target.value as Value)}
        >
          {Object.entries<string>(options).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
        <ChevronDown size={18} aria-hidden="true" />
      </div>
    </div>
  )
}

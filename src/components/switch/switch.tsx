import { Switch as RadixSwitch } from 'radix-ui'
import type { ReactNode } from 'react'
import './switch.css'

type Props = {
  /** O nome do que é ligado. Clicar nele também muda o estado. */
  label: ReactNode
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

/** Liga e desliga um recurso, na hora. */
export function Switch({ label, checked, onCheckedChange }: Props) {
  return (
    <label className="switch-field">
      <span>{label}</span>
      <RadixSwitch.Root className="switch" checked={checked} onCheckedChange={onCheckedChange}>
        <RadixSwitch.Thumb className="switch-thumb" />
      </RadixSwitch.Root>
    </label>
  )
}

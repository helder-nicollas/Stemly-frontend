import { LoaderCircle } from 'lucide-react'
import { Slot } from 'radix-ui'
import type { ComponentProps, MouseEvent } from 'react'
import { Tooltip } from '@/components/tooltip'
import './button.css'

type Props = Omit<ComponentProps<'button'>, 'className' | 'disabled' | 'title'> & {
  /**
   * primary: ação principal. quiet: ação discreta. ghost: ação discreta, sem fundo.
   * danger: ação sem volta. icon: ícone discreto. icon-danger: ícone de uma ação sem volta,
   * vermelho só no hover e no foco. round: ícone em destaque.
   */
  variant?: 'primary' | 'quiet' | 'ghost' | 'danger' | 'icon' | 'icon-danger' | 'round'
  /** Dá o visual do botão ao elemento de dentro, como um link. */
  asChild?: boolean
  /** Troca o ícone por um giro e ignora novos cliques. */
  isLoading?: boolean
  /** Desativa o botão e explica o motivo na dica. */
  disabledReason?: string
  /** A dica que aparece com o mouse em cima ou com o foco do teclado. */
  tooltip?: string
}

export function Button({
  variant = 'primary',
  asChild = false,
  isLoading = false,
  disabledReason,
  tooltip,
  children,
  ...props
}: Props) {
  const isBlocked = isLoading || disabledReason !== undefined
  const Component = asChild ? Slot.Root : 'button'

  return (
    <Tooltip text={disabledReason ?? tooltip}>
      <Component
        {...(!asChild && { type: 'button' as const })}
        {...props}
        {...(isBlocked && BLOCKED)}
        className={`button button-${variant}`}
        aria-busy={isLoading || undefined}
      >
        {isLoading && <LoaderCircle className="button-spinner" size={20} aria-hidden="true" />}
        <Slot.Slottable>{children}</Slot.Slottable>
      </Component>
    </Tooltip>
  )
}

// O atributo disabled tiraria o foco do teclado e impediria a dica de aparecer. Com
// aria-disabled, o botão continua alcançável, e os cliques são ignorados aqui.
const BLOCKED = {
  'aria-disabled': true,
  onClick: (event: MouseEvent) => event.preventDefault(),
  onPointerDown: undefined,
  onKeyDown: undefined,
}

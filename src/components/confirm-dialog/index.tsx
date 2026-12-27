import { AlertDialog } from 'radix-ui'
import type { ReactElement, ReactNode, SubmitEvent } from 'react'
import { Button } from '@/components/button'
import { Message } from '@/components/message'
import './confirm-dialog.css'

type Props = {
  /** O botão que abre a janela. */
  trigger: ReactElement
  title: string
  children: ReactNode
  /** Um campo a preencher antes de confirmar, como a senha. */
  field?: ReactNode
  confirmLabel: string
  isPending: boolean
  error?: string
  onConfirm: () => void
  onOpenChange?: (isOpen: boolean) => void
}

/** Pede confirmação antes de uma ação sem volta. Clicar fora não fecha, de propósito. */
export function ConfirmDialog({
  trigger,
  title,
  children,
  field,
  confirmLabel,
  isPending,
  error,
  onConfirm,
  onOpenChange,
}: Props) {
  function submit(event: SubmitEvent) {
    event.preventDefault()
    onConfirm()
  }

  return (
    <AlertDialog.Root onOpenChange={onOpenChange}>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="confirm-overlay" />
        <AlertDialog.Content className="confirm">
          <AlertDialog.Title>{title}</AlertDialog.Title>
          <AlertDialog.Description>{children}</AlertDialog.Description>
          <form onSubmit={submit} noValidate>
            {field}
            {error && <Message>{error}</Message>}
            <div className="confirm-actions">
              <AlertDialog.Cancel asChild>
                <Button variant="quiet">Cancelar</Button>
              </AlertDialog.Cancel>
              {/* Não usa AlertDialog.Action, que fecharia a janela antes da resposta. */}
              <Button type="submit" variant="danger" isLoading={isPending}>
                {confirmLabel}
              </Button>
            </div>
          </form>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

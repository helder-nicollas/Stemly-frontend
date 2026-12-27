import { AlertDialog } from 'radix-ui'
import type { ReactElement, ReactNode } from 'react'
import { Button } from '@/components/button'
import { Message } from '@/components/message'
import './confirm-dialog.css'

type Props = {
  /** O botão que abre a janela. */
  trigger: ReactElement
  title: string
  children: ReactNode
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
  confirmLabel,
  isPending,
  error,
  onConfirm,
  onOpenChange,
}: Props) {
  return (
    <AlertDialog.Root onOpenChange={onOpenChange}>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="confirm-overlay" />
        <AlertDialog.Content className="confirm">
          <AlertDialog.Title>{title}</AlertDialog.Title>
          <AlertDialog.Description>{children}</AlertDialog.Description>
          {error && <Message>{error}</Message>}
          <div className="confirm-actions">
            <AlertDialog.Cancel asChild>
              <Button variant="quiet">Cancelar</Button>
            </AlertDialog.Cancel>
            {/* Não usa AlertDialog.Action, que fecharia a janela antes da resposta. */}
            <Button variant="danger" onClick={onConfirm} isLoading={isPending}>
              {confirmLabel}
            </Button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

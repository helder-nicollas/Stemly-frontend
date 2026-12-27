import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { Toaster as Sonner } from 'sonner'
import './toaster.css'

/**
 * Onde os toasts aparecem. Fica uma vez só, no main.tsx, e qualquer tela avisa com o `toast` do
 * Sonner. As cores vêm do index.css, então seguem o tema sozinhas.
 */
export function Toaster() {
  return (
    <Sonner
      // No canto de cima, porque embaixo fica a barra de tocar.
      position="top-right"
      offset={16}
      mobileOffset={12}
      closeButton
      containerAriaLabel="Avisos"
      icons={{
        success: <CircleCheck size={20} aria-hidden="true" />,
        error: <CircleAlert size={20} aria-hidden="true" />,
        close: <X size={18} aria-hidden="true" />,
      }}
      toastOptions={{
        unstyled: true,
        closeButtonAriaLabel: 'Fechar aviso',
        classNames: {
          toast: 'toast',
          content: 'toast-content',
          title: 'toast-title',
          description: 'toast-description',
          icon: 'toast-icon',
          actionButton: 'toast-action',
          closeButton: 'toast-close',
        },
      }}
    />
  )
}

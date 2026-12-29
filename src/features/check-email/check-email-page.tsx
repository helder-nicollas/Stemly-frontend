import { toast } from 'sonner'
import { Link, Navigate, useLocation } from 'react-router'
import { z } from 'zod'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Message } from '@/components/message'
import { useRequestConfirmation } from '@/hooks/use-request-confirmation'
import { useCountdown } from './hooks/use-countdown'
import './check-email-page.css'

// O mesmo intervalo que a API exige entre dois envios.
const RESEND_SECONDS = 60

const stateSchema = z.object({
  email: z.string(),
  /** Acabou de sair um e-mail, no cadastro ou em um novo pedido. */
  isSent: z.boolean(),
})

export function CheckEmailPage() {
  const state = stateSchema.safeParse(useLocation().state)
  // Sem um cadastro ou um login antes, não há e-mail para mostrar.
  if (!state.success) return <Navigate to="/" replace />
  return <CheckEmail {...state.data} />
}

function CheckEmail({ email, isSent }: z.infer<typeof stateSchema>) {
  const request = useRequestConfirmation()
  const { secondsLeft, restart } = useCountdown(isSent ? RESEND_SECONDS : 0)

  const resend = () =>
    request.mutate(email, {
      onSuccess: () => {
        restart(RESEND_SECONDS)
        toast.success('Pedido enviado', { description: 'Vale o link do e-mail mais recente.' })
      },
    })

  return (
    <AuthScreen
      title="Confira seu e-mail"
      description={
        <>
          Enviamos um link para <strong>{email}</strong>. Abra a mensagem e confirme o cadastro para
          entrar. O link vale por 24 horas.
        </>
      }
    >
      <div className="check-email-resend">
        <p>Não chegou? Veja também a caixa de spam.</p>
        <Button
          variant="quiet"
          isLoading={request.isPending}
          disabledReason={secondsLeft > 0 ? 'Espere um minuto entre um envio e outro' : undefined}
          onClick={resend}
        >
          {secondsLeft > 0 ? `Reenviar em ${formatSeconds(secondsLeft)}` : 'Reenviar o e-mail'}
        </Button>
        {request.error && <Message>{request.error.message}</Message>}
      </div>
      <p>
        E-mail errado? <Link to="/signup">Cadastre-se de novo</Link>
      </p>
      <p>
        Já confirmou? <Link to="/">Entre</Link>
      </p>
    </AuthScreen>
  )
}

const formatSeconds = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

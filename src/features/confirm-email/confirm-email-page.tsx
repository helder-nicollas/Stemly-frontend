import { useLocation } from 'react-router'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Message } from '@/components/message'
import { ConfirmForm } from './components/confirm-form'
import { ExpiredLink } from './components/expired-link'
import { isInvalidLink, useConfirmationLink } from './hooks/use-confirm-email'

export function ConfirmEmailPage() {
  // O token vem depois do #, a parte do endereço que o navegador não envia ao servidor.
  const token = new URLSearchParams(useLocation().hash.slice(1)).get('token')
  return token ? <ConfirmationLink key={token} token={token} /> : <ExpiredLink />
}

function ConfirmationLink({ token }: { token: string }) {
  const { data: link, error, isPending, refetch } = useConfirmationLink(token)

  if (isPending) return null
  if (isInvalidLink(error)) return <ExpiredLink />
  if (error) {
    return (
      <AuthScreen title="Confirme seu cadastro">
        <Message>{error.message}</Message>
        <p>
          <Button variant="quiet" onClick={() => refetch()}>
            Tentar de novo
          </Button>
        </p>
      </AuthScreen>
    )
  }
  return <ConfirmForm token={token} email={link.email} />
}

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Message } from '@/components/message'
import { useRequestConfirmation } from '@/hooks/use-request-confirmation'
import { applyApiError } from '@/shared/apply-api-error'
import { type NewLinkData, newLinkSchema } from '../../utils/schemas'

export function ExpiredLink() {
  const request = useRequestConfirmation()
  const [sentTo, setSentTo] = useState<string>()
  const { register, handleSubmit, setError, formState } = useForm<NewLinkData>({
    resolver: zodResolver(newLinkSchema),
    defaultValues: { email: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    request.mutate(data.email, {
      onSuccess: () => setSentTo(data.email),
      onError: (error) => applyApiError(error, setError, ['email']),
    }),
  )

  if (sentTo) {
    return (
      <AuthScreen
        title="Confira seu e-mail"
        description={
          <>
            Se <strong>{sentTo}</strong> tiver um cadastro esperando confirmação, o link chega em
            instantes. Veja também a caixa de spam.
          </>
        }
      >
        <p>
          Já confirmou? <Link to="/">Entre</Link>
        </p>
      </AuthScreen>
    )
  }

  return (
    <AuthScreen
      title="Este link não vale mais"
      description="Ele venceu ou já foi usado. Se você já confirmou o cadastro, é só entrar."
    >
      <form onSubmit={submit} noValidate>
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="Ex. joao@email.com"
          error={errors.email?.message}
          {...register('email')}
        />
        {errors.root && <Message>{errors.root.message}</Message>}
        <Button type="submit" isLoading={request.isPending}>
          {request.isPending ? 'Enviando…' : 'Enviar um novo link'}
        </Button>
      </form>
      <p>
        Já confirmou? <Link to="/">Entre</Link>
      </p>
    </AuthScreen>
  )
}

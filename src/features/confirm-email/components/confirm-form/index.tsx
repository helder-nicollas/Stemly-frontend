import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Message } from '@/components/message'
import { applyApiError } from '@/shared/apply-api-error'
import { isInvalidLink, useConfirmEmail } from '../../hooks/use-confirm-email'
import { type ConfirmData, confirmSchema } from '../../utils/schemas'
import { ExpiredLink } from '../expired-link'

export function ConfirmForm({ token, email }: { token: string; email: string }) {
  const confirm = useConfirmEmail(token)
  const { register, handleSubmit, setError, formState } = useForm<ConfirmData>({
    resolver: zodResolver(confirmSchema),
    defaultValues: { password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    confirm.mutate(data, {
      onError: (error) => applyApiError(error, setError, ['password']),
    }),
  )

  // O link pode vencer enquanto a tela está aberta.
  if (isInvalidLink(confirm.error)) return <ExpiredLink />

  return (
    <AuthScreen
      title="Confirme seu cadastro"
      description={
        <>
          Digite a senha que você criou para confirmar <strong>{email}</strong> e entrar.
        </>
      }
    >
      <form onSubmit={submit} noValidate>
        {/* Diz ao gerenciador de senhas de qual conta é a senha. */}
        <input type="email" autoComplete="username" value={email} readOnly hidden />
        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {errors.root && <Message>{errors.root.message}</Message>}
        <Button type="submit" isLoading={confirm.isPending}>
          {confirm.isPending ? 'Confirmando…' : 'Confirmar e entrar'}
        </Button>
      </form>
    </AuthScreen>
  )
}

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Message } from '@/components/message'
import { ApiError } from '@/shared/api'
import { applyApiError } from '@/shared/apply-api-error'
import { useLogin } from './hooks/use-login'
import { type LoginData, loginSchema } from './utils/schemas'

export function LoginPage() {
  const login = useLogin()
  const navigate = useNavigate()
  const { register, handleSubmit, setError, formState } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    login.mutate(data, {
      onError: (error) => {
        // A senha está certa, mas falta confirmar o e-mail.
        if (error instanceof ApiError && error.status === 403) {
          navigate('/check-email', { state: { email: data.email, isSent: false } })
          return
        }
        applyApiError(error, setError, ['email', 'password'])
      },
    }),
  )

  return (
    <AuthScreen title="Entre na sua conta">
      <form onSubmit={submit} noValidate>
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="Ex. joao@email.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {errors.root && <Message>{errors.root.message}</Message>}
        <Button type="submit" isLoading={login.isPending}>
          {login.isPending ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
      <p>
        Ainda não tem conta? <Link to="/signup">Cadastre-se</Link>
      </p>
    </AuthScreen>
  )
}

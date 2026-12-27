import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Button } from '../../components/button/button'
import { Input } from '../../components/input/input'
import { Message } from '../../components/message/message'
import { applyApiError } from './apply-api-error'
import { AuthScreen } from './auth-screen'
import { type LoginData, loginSchema } from './schemas'
import { useLogin } from './use-auth'

export function LoginPage() {
  const login = useLogin()
  const { register, handleSubmit, setError, formState } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    login.mutate(data, {
      onError: (error) => applyApiError(error, setError, ['email', 'password']),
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

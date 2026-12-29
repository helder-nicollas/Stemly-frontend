import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { AuthScreen } from '@/components/auth-screen'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Message } from '@/components/message'
import { applyApiError } from '@/shared/apply-api-error'
import { useSignup } from './hooks/use-signup'
import { type SignupData, signupSchema } from './utils/schemas'

export function SignupPage() {
  const signup = useSignup()
  const navigate = useNavigate()
  const { register, handleSubmit, setError, formState } = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    signup.mutate(data, {
      onSuccess: () => navigate('/check-email', { state: { email: data.email, isSent: true } }),
      onError: (error) => applyApiError(error, setError, ['name', 'email', 'password']),
    }),
  )

  return (
    <AuthScreen title="Crie sua conta">
      <form onSubmit={submit} noValidate>
        <Input
          label="Nome"
          autoComplete="name"
          placeholder="Ex. João da Silva"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="Ex. joao@email.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Senha, com pelo menos 8 caracteres"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />
        {errors.root && <Message>{errors.root.message}</Message>}
        <Button type="submit" isLoading={signup.isPending}>
          {signup.isPending ? 'Criando…' : 'Criar conta'}
        </Button>
      </form>
      <p>
        Já tem conta? <Link to="/">Entre</Link>
      </p>
    </AuthScreen>
  )
}

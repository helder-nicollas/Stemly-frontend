import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/button'
import { Input } from '@/components/input'
import { Message } from '@/components/message'
import { applyApiError } from '@/shared/apply-api-error'
import type { User } from '@/shared/schemas'
import { useUpdateProfile } from '../../hooks/use-account'
import { type ProfileData, profileSchema } from '../../utils/schemas'
import './profile-form.css'

export function ProfileForm({ user }: { user: User }) {
  const updateProfile = useUpdateProfile()
  const { register, handleSubmit, setError, reset, formState } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name },
  })
  const { errors, isDirty } = formState

  const submit = handleSubmit((data) =>
    updateProfile.mutate(data, {
      onSuccess: ({ name }) => reset({ name }),
      onError: (error) => applyApiError(error, setError, ['name']),
    }),
  )

  return (
    <form className="profile-form" onSubmit={submit} noValidate>
      <Input
        label="Nome"
        autoComplete="name"
        placeholder="Ex. João da Silva"
        error={errors.name?.message}
        {...register('name')}
      />
      <dl className="profile-email">
        <dt>E-mail</dt>
        <dd>{user.email}</dd>
        <dd>É o seu login e ainda não pode ser trocado.</dd>
      </dl>
      {errors.root && <Message>{errors.root.message}</Message>}
      <div className="profile-form-actions">
        <Button type="submit" isLoading={updateProfile.isPending}>
          {updateProfile.isPending ? 'Salvando…' : 'Salvar'}
        </Button>
        {/* Fica sempre na página, porque o leitor de tela só anuncia o que muda dentro dele. */}
        <span role="status">{updateProfile.isSuccess && !isDirty && 'Nome salvo.'}</span>
      </div>
    </form>
  )
}

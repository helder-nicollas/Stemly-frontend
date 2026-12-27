import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/button'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { Input } from '@/components/input'
import { applyApiError } from '@/shared/apply-api-error'
import { useDeleteAccount } from '../../hooks/use-account'
import { type DeleteAccountData, deleteAccountSchema } from '../../utils/schemas'
import './delete-account.css'

export function DeleteAccount() {
  const deleteAccount = useDeleteAccount()
  const { register, handleSubmit, setError, reset, formState } = useForm<DeleteAccountData>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: '' },
  })
  const { errors } = formState

  const submit = handleSubmit((data) =>
    deleteAccount.mutate(data, {
      onError: (error) => applyApiError(error, setError, ['password']),
    }),
  )

  return (
    <div className="delete-account">
      <div>
        <strong>Apagar minha conta</strong>
        <p>As músicas e as faixas separadas são apagadas junto.</p>
      </div>
      <ConfirmDialog
        trigger={<Button variant="danger">Apagar conta</Button>}
        title="Apagar sua conta?"
        confirmLabel={deleteAccount.isPending ? 'Apagando…' : 'Apagar minha conta'}
        isPending={deleteAccount.isPending}
        error={errors.root?.message}
        onConfirm={submit}
        onOpenChange={() => reset()}
        field={
          <Input
            label="Digite sua senha para confirmar"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />
        }
      >
        Suas músicas e as faixas separadas serão apagadas junto. Não dá para desfazer.
      </ConfirmDialog>
    </div>
  )
}

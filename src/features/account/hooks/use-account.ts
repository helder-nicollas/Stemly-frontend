import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { z } from 'zod'
import { api, postJson, sendJson } from '@/shared/api'
import { USER_KEY, forgetUser } from '@/shared/query-client'
import { userSchema } from '@/shared/schemas'
import {
  type DeleteAccountData,
  type ProfileData,
  usageSchema,
} from '../utils/schemas'

// Senha errada precisa chegar como 422. Um 401 encerra a sessão no app inteiro.

export function useUpdateProfile() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: (data: ProfileData) => sendJson('PATCH', '/account', userSchema, data),
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

export function useUsage() {
  return useQuery({
    queryKey: ['account-usage'],
    queryFn: () => api('/account/usage', usageSchema),
  })
}

export function useDeleteAccount() {
  return useMutation({
    mutationFn: (data: DeleteAccountData) => postJson('/account/delete', z.void(), data),
    onSuccess: () => {
      forgetUser()
      toast.success('Conta apagada', { description: 'Suas músicas e as faixas saíram junto.' })
    },
  })
}

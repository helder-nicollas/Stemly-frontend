import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { z } from 'zod'
import { ApiError, postJson } from '@/shared/api'
import { USER_KEY, forgetUser } from '@/shared/query-client'
import { fetchUser } from '@/shared/session'
import { type ConfirmData, linkSchema } from '../utils/schemas'

export const isInvalidLink = (error: Error | null) =>
  error instanceof ApiError && error.status === 410

/** Pergunta de quem é o link, sem gastá-lo. */
export function useConfirmationLink(token: string) {
  return useQuery({
    queryKey: ['confirmation-link', token],
    queryFn: () => postJson('/auth/confirm-email/check', linkSchema, { token }),
    staleTime: Infinity,
    gcTime: 0,
    // Consultar de novo ao voltar para a aba apagaria o que a pessoa digitou.
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
}

/** Confirma o cadastro e entra na conta. */
export function useConfirmEmail(token: string) {
  const client = useQueryClient()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: async ({ password }: ConfirmData) => {
      await postJson('/auth/confirm-email', z.void(), { token, password })
      return fetchUser()
    },
    onSuccess: (user) => {
      // Tira da tela os dados de outra conta que estivesse aberta neste navegador.
      forgetUser()
      client.setQueryData(USER_KEY, user)
      navigate('/', { replace: true })
    },
  })
}

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { USER_KEY } from '../../../shared/query-client'
import { startSession } from '../../../shared/session'

export function useLogin() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: startSession,
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

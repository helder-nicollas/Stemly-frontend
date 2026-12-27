import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postJson } from '../../../shared/api'
import { USER_KEY } from '../../../shared/query-client'
import { userSchema } from '../../../shared/schemas'
import { startSession } from '../../../shared/session'
import type { SignupData } from '../utils/schemas'

export function useSignup() {
  const client = useQueryClient()
  return useMutation({
    mutationFn: async ({ name, email, password }: SignupData) => {
      await postJson('/auth/register', userSchema, { name, email, password })
      return startSession({ email, password })
    },
    onSuccess: (user) => client.setQueryData(USER_KEY, user),
  })
}

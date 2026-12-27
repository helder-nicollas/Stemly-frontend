import { useMutation, useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import { postJson } from '../shared/api'
import { USER_KEY, forgetUser } from '../shared/query-client'
import { fetchUser } from '../shared/session'

export function useUser() {
  return useQuery({ queryKey: USER_KEY, queryFn: fetchUser, staleTime: Infinity })
}

export function useLogout() {
  return useMutation({
    mutationFn: () => postJson('/auth/logout', z.void()),
    onSuccess: forgetUser,
  })
}

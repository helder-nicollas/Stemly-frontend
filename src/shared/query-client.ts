import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { ApiError } from './api'

export const USER_KEY = ['user']

/** Volta para o login e apaga os dados e os avisos, para a próxima pessoa não ver nada. */
export function forgetUser() {
  toast.dismiss()
  queryClient.setQueryData(USER_KEY, null)
  queryClient.removeQueries({ predicate: ({ queryKey }) => queryKey[0] !== USER_KEY[0] })
}

function handleError(error: Error) {
  // O login venceu.
  if (error instanceof ApiError && error.status === 401) forgetUser()
}

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleError }),
  mutationCache: new MutationCache({ onError: handleError }),
  defaultOptions: {
    queries: {
      // Repetir só ajuda quando o servidor falhou, não quando ele recusou o pedido.
      retry: (count, error) =>
        count < 2 && !(error instanceof ApiError && error.status < 500 && error.status > 0),
    },
  },
})

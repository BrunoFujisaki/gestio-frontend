import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { notifyUnauthorized } from '@/shared/session/unauthorized-handler'

export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: notifyUnauthorized }),
  mutationCache: new MutationCache({ onError: notifyUnauthorized }),
})

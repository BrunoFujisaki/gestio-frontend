import { queryOptions } from '@tanstack/react-query'
import { ApiError } from '@/shared/api/errors'
import { request } from '@/shared/api/http-client'
import type { SessionUser } from '@/shared/session/types'

type MeResponse = {
  id: string
  name: string
  email: string
  isActive: boolean
  createdAt: string
}

export const sessionQueryKey = ['session'] as const

async function fetchSessionUser(): Promise<SessionUser | null> {
  try {
    const me = await request<MeResponse>('/auth/me')
    return { id: me.id, name: me.name, email: me.email }
  } catch (error) {
    if (error instanceof ApiError && (error.status === 401 || error.status === 404)) {
      return null
    }
    throw error
  }
}

export const sessionQueryOptions = queryOptions({
  queryKey: sessionQueryKey,
  queryFn: fetchSessionUser,
  retry: false,
  staleTime: Infinity,
  refetchOnWindowFocus: false,
})

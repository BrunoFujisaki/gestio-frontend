import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from '@/shared/session/auth-context'
import { sessionQueryKey, sessionQueryOptions } from '@/shared/session/session-query'
import type { SessionNotice, SessionStatus, SessionUser } from '@/shared/session/types'
import { setUnauthorizedHandler } from '@/shared/session/unauthorized-handler'

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient()
  const sessionQuery = useQuery(sessionQueryOptions)
  const [notice, setNotice] = useState<SessionNotice>(null)

  useEffect(() => {
    if (sessionQuery.isError) {
      setNotice('connection')
    }
  }, [sessionQuery.isError])

  const signIn = useCallback(
    (user: SessionUser) => {
      queryClient.setQueryData(sessionQueryKey, user)
      setNotice(null)
    },
    [queryClient],
  )

  const endSession = useCallback(
    (nextNotice: SessionNotice) => {
      queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== sessionQueryKey[0] })
      queryClient.setQueryData(sessionQueryKey, null)
      setNotice(nextNotice)
    },
    [queryClient],
  )

  const clearNotice = useCallback(() => setNotice(null), [])

  useEffect(() => {
    setUnauthorizedHandler(() => endSession('expired'))
    return () => setUnauthorizedHandler(null)
  }, [endSession])

  const user = sessionQuery.data ?? null
  const status: SessionStatus = sessionQuery.isPending
    ? 'checking'
    : user !== null
      ? 'authenticated'
      : 'unauthenticated'

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, notice, signIn, endSession, clearNotice }),
    [status, user, notice, signIn, endSession, clearNotice],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

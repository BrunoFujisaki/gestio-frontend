import { createContext } from 'react'
import type { SessionNotice, SessionStatus, SessionUser } from '@/shared/session/types'

export type AuthContextValue = {
  status: SessionStatus
  user: SessionUser | null
  notice: SessionNotice
  signIn: (user: SessionUser) => void
  endSession: (notice: SessionNotice) => void
  clearNotice: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

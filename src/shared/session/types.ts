export type SessionUser = {
  id: string
  name: string
  email: string
}

export type SessionStatus = 'checking' | 'authenticated' | 'unauthenticated'

export type SessionNotice = 'expired' | 'connection' | null

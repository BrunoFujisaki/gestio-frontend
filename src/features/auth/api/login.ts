import type { LoginValues } from '@/features/auth/schemas/login-schema'
import { request } from '@/shared/api/http-client'
import type { SessionUser } from '@/shared/session/types'

type LoginResponse = {
  id: string
  name: string
  email: string
  expiresAt: string
}

export async function login(values: LoginValues): Promise<SessionUser> {
  const response = await request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: { email: values.email, password: values.password },
  })
  return { id: response.id, name: response.name, email: response.email }
}

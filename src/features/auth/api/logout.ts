import { request } from '@/shared/api/http-client'

export async function logout(): Promise<void> {
  await request<void>('/auth/logout', { method: 'POST' })
}

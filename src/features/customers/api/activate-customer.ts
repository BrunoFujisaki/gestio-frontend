import { request } from '@/shared/api/http-client'

export function activateCustomer(customerId: string): Promise<void> {
  return request<void>(`/customers/${encodeURIComponent(customerId)}/activate`, { method: 'POST' })
}

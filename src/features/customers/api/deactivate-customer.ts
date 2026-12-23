import { request } from '@/shared/api/http-client'

export function deactivateCustomer(customerId: string): Promise<void> {
  return request<void>(`/customers/${encodeURIComponent(customerId)}/deactivate`, { method: 'POST' })
}

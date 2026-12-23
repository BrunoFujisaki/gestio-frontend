import { request } from '@/shared/api/http-client'

export type CustomerDetail = {
  id: string
  name: string
  cpf: string | null
  notes: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export function getCustomer(customerId: string): Promise<CustomerDetail> {
  return request<CustomerDetail>(`/customers/${encodeURIComponent(customerId)}`)
}

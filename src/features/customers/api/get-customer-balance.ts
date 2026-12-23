import { request } from '@/shared/api/http-client'

export type CustomerBalance = {
  customerId: string
  balance: number
}

export function getCustomerBalance(customerId: string): Promise<CustomerBalance> {
  return request<CustomerBalance>(`/customers/${encodeURIComponent(customerId)}/balance`)
}

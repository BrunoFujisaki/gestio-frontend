import { toQueryString } from '@/features/customers/api/query-string'
import { request } from '@/shared/api/http-client'

export type CustomerListItem = {
  id: string
  name: string
  maskedCpf: string | null
  notes: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  purchasedInPeriod: number
  paidInPeriod: number
  pendingInPeriod: number
  currentBalance: number
}

export type CustomerPage = {
  items: CustomerListItem[]
  page: number
  pageSize: number
  totalItems: number
}

export type CustomerStatusParam = 'active' | 'inactive' | 'all'

export type CustomerSortParam = 'name' | 'balance'

export type ListCustomersParams = {
  page: number
  pageSize: number
  name?: string
  cpf?: string
  status?: CustomerStatusParam
  from?: string
  to?: string
  sort?: CustomerSortParam
}

export function listCustomers(params: ListCustomersParams): Promise<CustomerPage> {
  return request<CustomerPage>(`/customers?${toQueryString(params)}`)
}

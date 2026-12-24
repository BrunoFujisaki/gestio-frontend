import { request } from '@/shared/api/http-client'
import { toQueryString } from '@/shared/api/query-string'

export type SaleCustomer = {
  id: string
  name: string
}

export type CustomerSearchResult = SaleCustomer & {
  maskedCpf: string | null
}

type CustomerSearchPage = {
  items: CustomerSearchResult[]
}

const customerSearchLimit = 8

export function getSaleCustomer(customerId: string): Promise<SaleCustomer> {
  return request<SaleCustomer>(`/customers/${encodeURIComponent(customerId)}`)
}

export async function searchSaleCustomers(name: string): Promise<CustomerSearchResult[]> {
  const query = toQueryString({ name, status: 'all', page: 1, pageSize: customerSearchLimit })
  const page = await request<CustomerSearchPage>(`/customers?${query}`)
  return page.items
}

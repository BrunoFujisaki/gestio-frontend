import { toQueryString } from '@/features/customers/api/query-string'
import { request } from '@/shared/api/http-client'
import type { PeriodParams } from '@/shared/lib/period'

export type SaleStatus = 'Open' | 'Finalized' | 'Canceled'

export type SalePaymentStatus = 'Unpaid' | 'Partial' | 'Paid'

export type CustomerSale = {
  id: string
  number: number
  customerId: string | null
  status: SaleStatus
  total: number
  netPaid: number
  pendingAmount: number
  paymentStatus: SalePaymentStatus
  itemCount: number
  createdAt: string
  finalizedAt: string | null
  canceledAt: string | null
}

export type CustomerSalesPage = {
  items: CustomerSale[]
  page: number
  pageSize: number
  totalItems: number
}

export type ListCustomerSalesParams = PeriodParams & {
  customerId: string
  page: number
  pageSize: number
}

export function listCustomerSales(params: ListCustomerSalesParams): Promise<CustomerSalesPage> {
  return request<CustomerSalesPage>(`/sales?${toQueryString(params)}`)
}

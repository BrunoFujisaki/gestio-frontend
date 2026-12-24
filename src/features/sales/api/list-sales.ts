import { request } from '@/shared/api/http-client'
import { toQueryString } from '@/shared/api/query-string'
import type { PeriodParams } from '@/shared/lib/period'

export type SaleStatus = 'Open' | 'Finalized' | 'Canceled'

export type SalePaymentStatus = 'Unpaid' | 'Partial' | 'Paid'

export type SaleSummary = {
  id: string
  number: number
  customerId: string | null
  customerName: string | null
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

export type SalePage = {
  items: SaleSummary[]
  page: number
  pageSize: number
  totalItems: number
}

export type ListSalesParams = PeriodParams & {
  page: number
  pageSize: number
  status?: SaleStatus
  customerId?: string
  hasPendingBalance?: 'true'
}

export function listSales(params: ListSalesParams): Promise<SalePage> {
  return request<SalePage>(`/sales?${toQueryString(params)}`)
}

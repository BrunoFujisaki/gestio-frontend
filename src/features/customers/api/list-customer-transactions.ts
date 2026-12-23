import { toQueryString } from '@/features/customers/api/query-string'
import { request } from '@/shared/api/http-client'
import type { PeriodParams } from '@/shared/lib/period'

export type TransactionDirection = 'Debit' | 'Credit'

export type CustomerTransaction = {
  id: string
  saleId: string
  saleNumber: number
  direction: TransactionDirection
  amount: number
  signedAmount: number
  source: string
  paymentId: string | null
  paymentReversalId: string | null
  saleItemId: string | null
  productId: string | null
  productName: string | null
  quantity: number | null
  createdAt: string
}

export type CustomerTransactionsPage = {
  items: CustomerTransaction[]
  page: number
  pageSize: number
  totalItems: number
}

export type ListCustomerTransactionsParams = PeriodParams & {
  page: number
  pageSize: number
}

export function listCustomerTransactions(
  customerId: string,
  params: ListCustomerTransactionsParams,
): Promise<CustomerTransactionsPage> {
  return request<CustomerTransactionsPage>(
    `/customers/${encodeURIComponent(customerId)}/transactions?${toQueryString(params)}`,
  )
}

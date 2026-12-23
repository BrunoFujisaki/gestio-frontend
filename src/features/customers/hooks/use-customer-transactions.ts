import { useQueries, useQuery } from '@tanstack/react-query'
import {
  listCustomerTransactions,
  type CustomerTransaction,
} from '@/features/customers/api/list-customer-transactions'
import { customerSectionPageSize } from '@/features/customers/hooks/use-customer-sales'
import type { PeriodParams } from '@/shared/lib/period'

type NewestFirstWindow = {
  start: number
  end: number
  apiPages: number[]
}

function getNewestFirstWindow(totalItems: number, newestPage: number, pageSize: number): NewestFirstWindow {
  const end = totalItems - pageSize * (newestPage - 1)
  if (end <= 0) {
    return { start: 0, end: 0, apiPages: [] }
  }

  const start = Math.max(0, end - pageSize)
  const firstApiPage = Math.floor(start / pageSize) + 1
  const lastApiPage = Math.floor((end - 1) / pageSize) + 1
  const apiPages = Array.from({ length: lastApiPage - firstApiPage + 1 }, (_, index) => firstApiPage + index)
  return { start, end, apiPages }
}

export function useCustomerTransactions(customerId: string, period: PeriodParams, newestPage: number) {
  const pageSize = customerSectionPageSize

  const countQuery = useQuery({
    queryKey: ['customers', customerId, 'transactions', 'count', period] as const,
    queryFn: () => listCustomerTransactions(customerId, { ...period, page: 1, pageSize: 1 }),
  })

  const totalItems = countQuery.data?.totalItems
  const pageWindow = totalItems === undefined ? null : getNewestFirstWindow(totalItems, newestPage, pageSize)

  const pageQueries = useQueries({
    queries: (pageWindow?.apiPages ?? []).map((apiPage) => ({
      queryKey: ['customers', customerId, 'transactions', 'page', { ...period, apiPage, pageSize }] as const,
      queryFn: () => listCustomerTransactions(customerId, { ...period, page: apiPage, pageSize }),
    })),
  })

  const queries = [countQuery, ...pageQueries]
  const error = queries.find((query) => query.isError)?.error ?? null
  const isPending = !error && queries.some((query) => query.isPending)

  let items: CustomerTransaction[] = []
  if (pageWindow && !isPending && !error && pageWindow.apiPages.length > 0) {
    const offset = (pageWindow.apiPages[0] - 1) * pageSize
    const loaded = pageQueries.flatMap((query) => query.data?.items ?? [])
    items = loaded.slice(pageWindow.start - offset, pageWindow.end - offset).reverse()
  }

  return {
    items,
    totalItems: totalItems ?? 0,
    totalPages: totalItems ? Math.ceil(totalItems / pageSize) : 0,
    isPending,
    isError: error !== null,
    error,
    refetch: () => {
      void countQuery.refetch()
      pageQueries.forEach((query) => void query.refetch())
    },
  }
}

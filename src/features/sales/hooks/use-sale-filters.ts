import { useCallback, useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import type { ListSalesParams, SaleStatus } from '@/features/sales/api/list-sales'
import { salesPageSize } from '@/features/sales/hooks/use-sales'
import { parseIsoDate, toIsoDate } from '@/shared/lib/format-date'
import { toPeriodParams } from '@/shared/lib/period'
import { parsePageParam, readMappedParam, writeSearchParam } from '@/shared/lib/search-params'

export type SaleStatusFilter = 'all' | SaleStatus

export type SaleFilters = {
  status: SaleStatusFilter
  pendingOnly: boolean
  customerId: string | null
  from: Date | null
  to: Date | null
}

export type SaleFiltersPatch = Partial<SaleFilters>

const params = {
  page: 'pagina',
  status: 'situacao',
  pending: 'pendente',
  customer: 'cliente',
  from: 'de',
  to: 'ate',
} as const

const statusToUrl: Record<SaleStatusFilter, string | null> = {
  all: null,
  Open: 'abertas',
  Finalized: 'finalizadas',
  Canceled: 'canceladas',
}

const pendingOnlyUrlValue = 'sim'

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function readCustomerId(value: string | null): string | null {
  return value !== null && uuidPattern.test(value) ? value : null
}

function readFilters(searchParams: URLSearchParams): SaleFilters {
  const from = parseIsoDate(searchParams.get(params.from))
  const to = parseIsoDate(searchParams.get(params.to))

  return {
    status: readMappedParam(statusToUrl, searchParams.get(params.status), 'all'),
    pendingOnly: searchParams.get(params.pending) === pendingOnlyUrlValue,
    customerId: readCustomerId(searchParams.get(params.customer)),
    from,
    to: from && to && to < from ? null : to,
  }
}

export function toListSalesParams(filters: SaleFilters, page: number): ListSalesParams {
  return {
    page,
    pageSize: salesPageSize,
    status: filters.status === 'all' ? undefined : filters.status,
    customerId: filters.customerId ?? undefined,
    hasPendingBalance: filters.pendingOnly ? 'true' : undefined,
    ...toPeriodParams(filters.from, filters.to),
  }
}

export function useSaleFilters() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const requestedPage = parsePageParam(searchParams.get(params.page))

  const setFilters = useCallback(
    (patch: SaleFiltersPatch) => {
      setSearchParams((current) => {
        const next = new URLSearchParams(current)
        next.delete(params.page)
        if (patch.status) writeSearchParam(next, params.status, statusToUrl[patch.status])
        if ('customerId' in patch) writeSearchParam(next, params.customer, patch.customerId ?? null)
        if ('pendingOnly' in patch) writeSearchParam(next, params.pending, patch.pendingOnly ? pendingOnlyUrlValue : null)
        if ('from' in patch) writeSearchParam(next, params.from, patch.from ? toIsoDate(patch.from) : null)
        if ('to' in patch) writeSearchParam(next, params.to, patch.to ? toIsoDate(patch.to) : null)
        return next
      })
    },
    [setSearchParams],
  )

  const clearFilters = useCallback(() => setSearchParams(new URLSearchParams()), [setSearchParams])

  const pageHref = useCallback(
    (page: number) => {
      const next = new URLSearchParams(searchParams)
      writeSearchParam(next, params.page, page === 1 ? null : String(page))
      const query = next.toString()
      return query ? `${pathname}?${query}` : pathname
    },
    [pathname, searchParams],
  )

  return {
    filters,
    requestedPage,
    setFilters,
    clearFilters,
    pageHref,
    isFiltering:
      filters.status !== 'all' ||
      filters.pendingOnly ||
      filters.customerId !== null ||
      filters.from !== null ||
      filters.to !== null,
  }
}

import { useCallback, useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import type {
  CustomerSortParam,
  CustomerStatusParam,
  ListCustomersParams,
} from '@/features/customers/api/list-customers'
import { customersPageSize } from '@/features/customers/hooks/use-customers'
import { cpfLength, onlyCpfDigits } from '@/shared/lib/format-cpf'
import { parseIsoDate, toIsoDate } from '@/shared/lib/format-date'
import { toPeriodParams } from '@/shared/lib/period'
import {
  nameSearchMinLength,
  parsePageParam,
  readMappedParam,
  writeSearchParam,
} from '@/shared/lib/search-params'

export type CustomerFilters = {
  name: string
  cpf: string
  status: CustomerStatusParam
  sort: CustomerSortParam
  from: Date | null
  to: Date | null
}

export type CustomerFiltersPatch = Partial<CustomerFilters>

const params = {
  page: 'pagina',
  name: 'nome',
  cpf: 'cpf',
  status: 'situacao',
  sort: 'ordem',
  from: 'de',
  to: 'ate',
} as const

const statusToUrl: Record<CustomerStatusParam, string | null> = {
  active: null,
  inactive: 'inativos',
  all: 'todos',
}

const sortToUrl: Record<CustomerSortParam, string | null> = {
  name: null,
  balance: 'saldo',
}

function readFilters(searchParams: URLSearchParams): CustomerFilters {
  const from = parseIsoDate(searchParams.get(params.from))
  const to = parseIsoDate(searchParams.get(params.to))

  return {
    name: searchParams.get(params.name) ?? '',
    cpf: onlyCpfDigits(searchParams.get(params.cpf) ?? ''),
    status: readMappedParam(statusToUrl, searchParams.get(params.status), 'active'),
    sort: readMappedParam(sortToUrl, searchParams.get(params.sort), 'name'),
    from,
    to: from && to && to < from ? null : to,
  }
}

export function toListCustomersParams(filters: CustomerFilters, page: number): ListCustomersParams {
  const name = filters.name.trim()

  return {
    page,
    pageSize: customersPageSize,
    name: name.length >= nameSearchMinLength ? name : undefined,
    cpf: filters.cpf.length === cpfLength ? filters.cpf : undefined,
    status: filters.status === 'active' ? undefined : filters.status,
    sort: filters.sort === 'name' ? undefined : filters.sort,
    ...toPeriodParams(filters.from, filters.to),
  }
}

export function useCustomerFilters() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const requestedPage = parsePageParam(searchParams.get(params.page))

  const setFilters = useCallback(
    (patch: CustomerFiltersPatch, options: { replace?: boolean } = {}) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete(params.page)
          if ('name' in patch) writeSearchParam(next, params.name, patch.name ?? null)
          if ('cpf' in patch) writeSearchParam(next, params.cpf, patch.cpf ?? null)
          if (patch.status) writeSearchParam(next, params.status, statusToUrl[patch.status])
          if (patch.sort) writeSearchParam(next, params.sort, sortToUrl[patch.sort])
          if ('from' in patch) writeSearchParam(next, params.from, patch.from ? toIsoDate(patch.from) : null)
          if ('to' in patch) writeSearchParam(next, params.to, patch.to ? toIsoDate(patch.to) : null)
          return next
        },
        { replace: options.replace },
      )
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

  const isFiltering =
    filters.name.trim() !== '' ||
    filters.cpf !== '' ||
    filters.status !== 'active' ||
    filters.from !== null ||
    filters.to !== null

  return {
    filters,
    requestedPage,
    setFilters,
    clearFilters,
    pageHref,
    isFiltering,
    hasActiveFilters: isFiltering || filters.sort !== 'name',
  }
}

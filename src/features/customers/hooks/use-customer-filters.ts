import { useCallback, useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import type {
  CustomerSortParam,
  CustomerStatusParam,
  ListCustomersParams,
} from '@/features/customers/api/list-customers'
import { customersPageSize } from '@/features/customers/hooks/use-customers'
import { cpfLength, onlyCpfDigits } from '@/shared/lib/format-cpf'
import { addDays, parseIsoDate, toIsoDate } from '@/shared/lib/format-date'

export const nameSearchMinLength = 3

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

function fromUrl<T extends string>(map: Record<T, string | null>, value: string | null, fallback: T): T {
  const entry = Object.entries(map).find(([, urlValue]) => urlValue !== null && urlValue === value)
  return entry ? (entry[0] as T) : fallback
}

function parsePage(value: string | null): number | null {
  if (value === null) {
    return 1
  }
  if (!/^\d+$/.test(value)) {
    return null
  }
  const page = Number(value)
  return page >= 1 ? page : null
}

function readFilters(searchParams: URLSearchParams): CustomerFilters {
  const from = parseIsoDate(searchParams.get(params.from))
  const to = parseIsoDate(searchParams.get(params.to))

  return {
    name: searchParams.get(params.name) ?? '',
    cpf: onlyCpfDigits(searchParams.get(params.cpf) ?? ''),
    status: fromUrl(statusToUrl, searchParams.get(params.status), 'active'),
    sort: fromUrl(sortToUrl, searchParams.get(params.sort), 'name'),
    from,
    to: from && to && to < from ? null : to,
  }
}

function writeFilter(searchParams: URLSearchParams, key: string, value: string | null) {
  if (value) {
    searchParams.set(key, value)
  } else {
    searchParams.delete(key)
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
    from: filters.from ? `${toIsoDate(filters.from)}T00:00:00` : undefined,
    to: filters.to ? `${toIsoDate(addDays(filters.to, 1))}T00:00:00` : undefined,
  }
}

export function useCustomerFilters() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const requestedPage = parsePage(searchParams.get(params.page))

  const setFilters = useCallback(
    (patch: CustomerFiltersPatch, options: { replace?: boolean } = {}) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete(params.page)
          if ('name' in patch) writeFilter(next, params.name, patch.name ?? null)
          if ('cpf' in patch) writeFilter(next, params.cpf, patch.cpf ?? null)
          if (patch.status) writeFilter(next, params.status, statusToUrl[patch.status])
          if (patch.sort) writeFilter(next, params.sort, sortToUrl[patch.sort])
          if ('from' in patch) writeFilter(next, params.from, patch.from ? toIsoDate(patch.from) : null)
          if ('to' in patch) writeFilter(next, params.to, patch.to ? toIsoDate(patch.to) : null)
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
      writeFilter(next, params.page, page === 1 ? null : String(page))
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

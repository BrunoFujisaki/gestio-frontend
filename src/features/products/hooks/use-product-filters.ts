import { useCallback, useMemo } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import type { ListProductsParams, ProductStatusParam } from '@/features/products/api/list-products'
import { productsPageSize } from '@/features/products/hooks/use-products'
import {
  nameSearchMinLength,
  parsePageParam,
  readMappedParam,
  writeSearchParam,
} from '@/shared/lib/search-params'

export type ProductFilters = {
  name: string
  status: ProductStatusParam
}

export type ProductFiltersPatch = Partial<ProductFilters>

const params = {
  page: 'pagina',
  name: 'nome',
  status: 'situacao',
} as const

const statusToUrl: Record<ProductStatusParam, string | null> = {
  active: null,
  inactive: 'inativos',
  all: 'todos',
}

function readFilters(searchParams: URLSearchParams): ProductFilters {
  return {
    name: searchParams.get(params.name) ?? '',
    status: readMappedParam(statusToUrl, searchParams.get(params.status), 'active'),
  }
}

export function toListProductsParams(filters: ProductFilters, page: number): ListProductsParams {
  const name = filters.name.trim()

  return {
    page,
    pageSize: productsPageSize,
    name: name.length >= nameSearchMinLength ? name : undefined,
    status: filters.status === 'active' ? undefined : filters.status,
  }
}

export function useProductFilters() {
  const { pathname } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = useMemo(() => readFilters(searchParams), [searchParams])
  const requestedPage = parsePageParam(searchParams.get(params.page))

  const setFilters = useCallback(
    (patch: ProductFiltersPatch, options: { replace?: boolean } = {}) => {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current)
          next.delete(params.page)
          if ('name' in patch) writeSearchParam(next, params.name, patch.name ?? null)
          if (patch.status) writeSearchParam(next, params.status, statusToUrl[patch.status])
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

  return {
    filters,
    requestedPage,
    setFilters,
    clearFilters,
    pageHref,
    isFiltering: filters.name.trim() !== '' || filters.status !== 'active',
  }
}

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listProducts, type ListProductsParams } from '@/features/products/api/list-products'

export const productsPageSize = 20

export function useProducts(params: ListProductsParams) {
  return useQuery({
    queryKey: ['products', 'list', params] as const,
    queryFn: () => listProducts(params),
    placeholderData: keepPreviousData,
  })
}

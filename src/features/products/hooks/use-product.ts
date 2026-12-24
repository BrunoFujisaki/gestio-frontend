import { useQuery } from '@tanstack/react-query'
import { getProduct } from '@/features/products/api/get-product'
import { retryUnlessNotFound } from '@/shared/api/errors'

export function useProduct(productId: string) {
  return useQuery({
    queryKey: ['products', productId, 'detail'] as const,
    queryFn: () => getProduct(productId),
    retry: retryUnlessNotFound,
  })
}

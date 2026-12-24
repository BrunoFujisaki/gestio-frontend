import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { activateProduct } from '@/features/products/api/activate-product'
import { createProduct } from '@/features/products/api/create-product'
import { deactivateProduct } from '@/features/products/api/deactivate-product'
import { updateProduct } from '@/features/products/api/update-product'
import type { ProductFormValues } from '@/features/products/schemas/product-form-schema'

const productListKey = ['products', 'list'] as const

function invalidateProduct(queryClient: QueryClient, productId: string) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: productListKey }),
    queryClient.invalidateQueries({ queryKey: ['products', productId, 'detail'] }),
  ])
}

export function useCreateProduct() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: productListKey }),
  })
}

export function useUpdateProduct(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: ProductFormValues) => updateProduct(productId, values),
    onSuccess: () => invalidateProduct(queryClient, productId),
  })
}

export function useDeactivateProduct(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => deactivateProduct(productId),
    onSuccess: () => invalidateProduct(queryClient, productId),
  })
}

export function useActivateProduct(productId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => activateProduct(productId),
    onSuccess: () => invalidateProduct(queryClient, productId),
  })
}

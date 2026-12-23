import { toProductBody } from '@/features/products/api/create-product'
import type { Product } from '@/features/products/api/list-products'
import type { ProductFormValues } from '@/features/products/schemas/product-form-schema'
import { request } from '@/shared/api/http-client'

export function updateProduct(productId: string, values: ProductFormValues): Promise<Product> {
  return request<Product>(`/products/${encodeURIComponent(productId)}`, {
    method: 'PUT',
    body: toProductBody(values),
  })
}

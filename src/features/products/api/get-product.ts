import type { Product } from '@/features/products/api/list-products'
import { request } from '@/shared/api/http-client'

export function getProduct(productId: string): Promise<Product> {
  return request<Product>(`/products/${encodeURIComponent(productId)}`)
}

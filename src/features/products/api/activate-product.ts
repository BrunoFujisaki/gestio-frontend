import { request } from '@/shared/api/http-client'

export function activateProduct(productId: string): Promise<void> {
  return request<void>(`/products/${encodeURIComponent(productId)}/activate`, { method: 'POST' })
}

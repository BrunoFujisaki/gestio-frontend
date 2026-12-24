import { request } from '@/shared/api/http-client'

export function deactivateProduct(productId: string): Promise<void> {
  return request<void>(`/products/${encodeURIComponent(productId)}/deactivate`, { method: 'POST' })
}

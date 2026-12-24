import type { Product } from '@/features/products/api/list-products'
import type { ProductFormValues } from '@/features/products/schemas/product-form-schema'
import { request } from '@/shared/api/http-client'
import { JsonDecimal } from '@/shared/api/json-body'

export function toProductBody(values: ProductFormValues) {
  return { name: values.name, description: values.description, price: new JsonDecimal(values.price) }
}

export function createProduct(values: ProductFormValues): Promise<Product> {
  return request<Product>('/products', { method: 'POST', body: toProductBody(values) })
}

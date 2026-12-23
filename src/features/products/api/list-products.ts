import { request } from '@/shared/api/http-client'
import { toQueryString } from '@/shared/api/query-string'

export type Product = {
  id: string
  name: string
  description: string | null
  price: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type ProductPage = {
  items: Product[]
  page: number
  pageSize: number
  totalItems: number
}

export type ProductStatusParam = 'active' | 'inactive' | 'all'

export type ListProductsParams = {
  page: number
  pageSize: number
  name?: string
  status?: ProductStatusParam
}

export function listProducts(params: ListProductsParams): Promise<ProductPage> {
  return request<ProductPage>(`/products?${toQueryString(params)}`)
}

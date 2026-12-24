import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listSales, type ListSalesParams } from '@/features/sales/api/list-sales'

export const salesPageSize = 20

export function useSales(params: ListSalesParams) {
  return useQuery({
    queryKey: ['sales', 'list', params] as const,
    queryFn: () => listSales(params),
    placeholderData: keepPreviousData,
  })
}

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { listCustomerSales } from '@/features/customers/api/list-customer-sales'
import type { PeriodParams } from '@/shared/lib/period'

export const customerSectionPageSize = 10

export function useCustomerSales(customerId: string, period: PeriodParams, page: number) {
  const params = { customerId, page, pageSize: customerSectionPageSize, ...period }

  return useQuery({
    queryKey: ['customers', customerId, 'sales', params] as const,
    queryFn: () => listCustomerSales(params),
    placeholderData: keepPreviousData,
  })
}

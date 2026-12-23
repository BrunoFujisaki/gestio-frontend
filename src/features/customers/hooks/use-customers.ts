import { keepPreviousData, queryOptions, useQuery } from '@tanstack/react-query'
import { listCustomers, type ListCustomersParams } from '@/features/customers/api/list-customers'

export const customersPageSize = 20

export function customersQueryOptions(params: ListCustomersParams) {
  return queryOptions({
    queryKey: ['customers', 'list', params] as const,
    queryFn: () => listCustomers(params),
    placeholderData: keepPreviousData,
  })
}

export function useCustomers(params: ListCustomersParams) {
  return useQuery(customersQueryOptions(params))
}

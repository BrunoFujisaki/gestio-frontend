import { useQuery } from '@tanstack/react-query'
import { getSaleCustomer, searchSaleCustomers } from '@/features/sales/api/customers'
import { retryUnlessNotFound } from '@/shared/api/errors'
import { nameSearchMinLength } from '@/shared/lib/search-params'

export function useSelectedCustomer(customerId: string | null) {
  return useQuery({
    queryKey: ['customers', customerId ?? '', 'detail'] as const,
    queryFn: () => getSaleCustomer(customerId ?? ''),
    enabled: customerId !== null,
    retry: retryUnlessNotFound,
  })
}

export function useCustomerSearch(name: string) {
  const term = name.trim()

  return useQuery({
    queryKey: ['sales', 'customer-search', term] as const,
    queryFn: () => searchSaleCustomers(term),
    enabled: term.length >= nameSearchMinLength,
  })
}

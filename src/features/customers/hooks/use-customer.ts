import { useQuery } from '@tanstack/react-query'
import { getCustomer } from '@/features/customers/api/get-customer'
import { getCustomerBalance } from '@/features/customers/api/get-customer-balance'
import { retryUnlessNotFound } from '@/shared/api/errors'

export function useCustomer(customerId: string) {
  return useQuery({
    queryKey: ['customers', customerId, 'detail'] as const,
    queryFn: () => getCustomer(customerId),
    retry: retryUnlessNotFound,
  })
}

export function useCustomerBalance(customerId: string) {
  return useQuery({
    queryKey: ['customers', customerId, 'balance'] as const,
    queryFn: () => getCustomerBalance(customerId),
    retry: retryUnlessNotFound,
  })
}

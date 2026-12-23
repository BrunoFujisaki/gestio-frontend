import { useQuery } from '@tanstack/react-query'
import { getCustomer } from '@/features/customers/api/get-customer'
import { getCustomerBalance } from '@/features/customers/api/get-customer-balance'
import { ApiError } from '@/shared/api/errors'

const maxRetries = 2

export function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404
}

function retryUnlessNotFound(failureCount: number, error: unknown): boolean {
  return !isNotFound(error) && failureCount < maxRetries
}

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

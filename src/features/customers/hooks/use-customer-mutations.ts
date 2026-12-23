import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { activateCustomer } from '@/features/customers/api/activate-customer'
import { createCustomer } from '@/features/customers/api/create-customer'
import { deactivateCustomer } from '@/features/customers/api/deactivate-customer'
import { updateCustomer } from '@/features/customers/api/update-customer'
import type { CustomerFormValues } from '@/features/customers/schemas/customer-form-schema'

const customerListKey = ['customers', 'list'] as const

function invalidateCustomer(queryClient: QueryClient, customerId: string) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: customerListKey }),
    queryClient.invalidateQueries({ queryKey: ['customers', customerId, 'detail'] }),
  ])
}

export function useCreateCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: customerListKey })
    },
  })
}

export function useUpdateCustomer(customerId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: CustomerFormValues) => updateCustomer(customerId, values),
    onSuccess: () => invalidateCustomer(queryClient, customerId),
  })
}

export function useDeactivateCustomer(customerId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => deactivateCustomer(customerId),
    onSuccess: () => invalidateCustomer(queryClient, customerId),
  })
}

export function useActivateCustomer(customerId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => activateCustomer(customerId),
    onSuccess: () => invalidateCustomer(queryClient, customerId),
  })
}

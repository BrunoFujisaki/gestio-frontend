import type { CustomerSummary } from '@/features/customers/api/create-customer'
import type { CustomerFormValues } from '@/features/customers/schemas/customer-form-schema'
import { request } from '@/shared/api/http-client'

export function updateCustomer(customerId: string, values: CustomerFormValues): Promise<CustomerSummary> {
  return request<CustomerSummary>(`/customers/${encodeURIComponent(customerId)}`, {
    method: 'PUT',
    body: { name: values.name, cpf: values.cpf, notes: values.notes },
  })
}

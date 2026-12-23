import type { CustomerFormValues } from '@/features/customers/schemas/customer-form-schema'
import { request } from '@/shared/api/http-client'

export type CustomerSummary = {
  id: string
  name: string
  maskedCpf: string | null
  notes: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export function createCustomer(values: CustomerFormValues): Promise<CustomerSummary> {
  return request<CustomerSummary>('/customers', {
    method: 'POST',
    body: { name: values.name, cpf: values.cpf || null, notes: values.notes },
  })
}

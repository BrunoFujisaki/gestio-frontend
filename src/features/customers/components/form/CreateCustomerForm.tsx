import { useLocation, useNavigate } from 'react-router'
import { CustomerForm } from '@/features/customers/components/form/CustomerForm'
import { useCreateCustomer } from '@/features/customers/hooks/use-customer-mutations'
import { customerFormMessages } from '@/features/customers/messages'
import type { CustomerFormInput, CustomerFormValues } from '@/features/customers/schemas/customer-form-schema'

const emptyValues: CustomerFormInput = { name: '', cpf: '', notes: '' }

type CreateCustomerFormProps = {
  replaceHistory?: boolean
}

export function CreateCustomerForm({ replaceHistory = false }: CreateCustomerFormProps) {
  const createCustomer = useCreateCustomer()
  const navigate = useNavigate()
  const { search } = useLocation()

  const handleSubmit = async (values: CustomerFormValues) => {
    const customer = await createCustomer.mutateAsync(values)
    void navigate(`/clientes/${customer.id}`, { replace: replaceHistory, state: { listSearch: search } })
  }

  return (
    <CustomerForm
      defaultValues={emptyValues}
      submitLabel={customerFormMessages.create}
      submittingLabel={customerFormMessages.creating}
      showCpfConflictOnField
      onSubmit={handleSubmit}
    />
  )
}

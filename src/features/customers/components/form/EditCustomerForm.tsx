import type { CustomerDetail } from '@/features/customers/api/get-customer'
import { CustomerForm } from '@/features/customers/components/form/CustomerForm'
import { useUpdateCustomer } from '@/features/customers/hooks/use-customer-mutations'
import { customerFormMessages } from '@/features/customers/messages'
import type { CustomerFormValues } from '@/features/customers/schemas/customer-form-schema'

type EditCustomerFormProps = {
  customer: CustomerDetail
  onSaved: () => void
}

export function EditCustomerForm({ customer, onSaved }: EditCustomerFormProps) {
  const updateCustomer = useUpdateCustomer(customer.id)

  const handleSubmit = async (values: CustomerFormValues) => {
    await updateCustomer.mutateAsync(values)
    onSaved()
  }

  return (
    <CustomerForm
      defaultValues={{ name: customer.name, cpf: customer.cpf ?? '', notes: customer.notes ?? '' }}
      submitLabel={customerFormMessages.save}
      submittingLabel={customerFormMessages.saving}
      cpfHint={customer.cpf ? customerFormMessages.cpfRemoveHint : undefined}
      onSubmit={handleSubmit}
    />
  )
}

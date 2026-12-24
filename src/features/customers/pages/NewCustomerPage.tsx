import { CreateCustomerForm } from '@/features/customers/components/form/CreateCustomerForm'
import { customerFormMessages } from '@/features/customers/messages'
import { FormPageLayout } from '@/shared/components/form/FormPageLayout'
import { useGoBack } from '@/shared/lib/hooks/use-go-back'

const customersPath = '/clientes'

export function NewCustomerPage() {
  const goBack = useGoBack(customersPath)

  return (
    <FormPageLayout title={customerFormMessages.newTitle} onBack={goBack}>
      <CreateCustomerForm replaceHistory />
    </FormPageLayout>
  )
}

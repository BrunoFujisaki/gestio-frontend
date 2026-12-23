import type { CustomerDetail } from '@/features/customers/api/get-customer'
import { DeactivateCustomerButton } from '@/features/customers/components/detail/DeactivateCustomerButton'
import { EditCustomerButton } from '@/features/customers/components/detail/EditCustomerButton'
import { ReactivateCustomerButton } from '@/features/customers/components/detail/ReactivateCustomerButton'

type CustomerActionsProps = {
  customer: CustomerDetail
}

export function CustomerActions({ customer }: CustomerActionsProps) {
  if (!customer.isActive) {
    return <ReactivateCustomerButton customerId={customer.id} />
  }

  return (
    <div className="flex flex-wrap gap-2">
      <DeactivateCustomerButton customer={customer} />
      <EditCustomerButton customer={customer} />
    </div>
  )
}

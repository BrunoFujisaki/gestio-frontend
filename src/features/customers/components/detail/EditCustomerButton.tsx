import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { Link } from 'react-router'
import type { CustomerDetail } from '@/features/customers/api/get-customer'
import { EditCustomerForm } from '@/features/customers/components/form/EditCustomerForm'
import { customerActionsMessages, customerFormMessages } from '@/features/customers/messages'
import { FormDialog } from '@/shared/components/form/FormDialog'
import { useIsMobile } from '@/shared/lib/hooks/use-mobile'
import { Button } from '@/shared/ui/button'

type EditCustomerButtonProps = {
  customer: CustomerDetail
}

export function EditCustomerButton({ customer }: EditCustomerButtonProps) {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const content = (
    <>
      <Pencil data-icon="inline-start" aria-hidden="true" />
      {customerActionsMessages.edit}
    </>
  )

  if (isMobile) {
    return (
      <Button asChild variant="outline" size="lg" className="h-11 px-4 font-semibold">
        <Link to={`/clientes/${customer.id}/editar`}>{content}</Link>
      </Button>
    )
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title={customerFormMessages.editTitle}
      description={customerFormMessages.dialogDescription}
      trigger={
        <Button type="button" variant="outline" size="lg" className="h-10 px-4 font-semibold">
          {content}
        </Button>
      }
    >
      <EditCustomerForm customer={customer} onSaved={() => setOpen(false)} />
    </FormDialog>
  )
}

import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Link } from 'react-router'
import { CreateCustomerForm } from '@/features/customers/components/form/CreateCustomerForm'
import { customerFormMessages, customersMessages } from '@/features/customers/messages'
import { FormDialog } from '@/shared/components/form/FormDialog'
import { useIsMobile } from '@/shared/lib/hooks/use-mobile'
import { Button } from '@/shared/ui/button'

const newCustomerPath = '/clientes/novo'

export function NewCustomerButton() {
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(false)
  const content = (
    <>
      <UserPlus data-icon="inline-start" aria-hidden="true" />
      {customersMessages.newCustomer}
    </>
  )

  if (isMobile) {
    return (
      <Button asChild size="lg" className="h-11 px-4 font-semibold">
        <Link to={newCustomerPath}>{content}</Link>
      </Button>
    )
  }

  return (
    <FormDialog
      open={open}
      onOpenChange={setOpen}
      title={customerFormMessages.newTitle}
      description={customerFormMessages.dialogDescription}
      trigger={
        <Button type="button" size="lg" className="h-10 px-4 font-semibold">
          {content}
        </Button>
      }
    >
      <CreateCustomerForm />
    </FormDialog>
  )
}

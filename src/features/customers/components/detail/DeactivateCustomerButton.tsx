import { useState } from 'react'
import { UserX } from 'lucide-react'
import type { CustomerDetail } from '@/features/customers/api/get-customer'
import { useDeactivateCustomer } from '@/features/customers/hooks/use-customer-mutations'
import { customerActionsMessages } from '@/features/customers/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { Alert, AlertDescription } from '@/shared/ui/alert'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/ui/alert-dialog'
import { Button } from '@/shared/ui/button'
import { Spinner } from '@/shared/ui/spinner'

type DeactivateCustomerButtonProps = {
  customer: CustomerDetail
}

export function DeactivateCustomerButton({ customer }: DeactivateCustomerButtonProps) {
  const [open, setOpen] = useState(false)
  const deactivate = useDeactivateCustomer(customer.id)
  const messages = customerActionsMessages
  const errors = deactivate.isError ? getErrorMessages(deactivate.error) : []

  const handleOpenChange = (nextOpen: boolean) => {
    if (deactivate.isPending) {
      return
    }
    if (nextOpen) {
      deactivate.reset()
    }
    setOpen(nextOpen)
  }

  const confirm = () => {
    deactivate.mutate(undefined, { onSuccess: () => setOpen(false) })
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogTrigger asChild>
        <Button type="button" variant="outline" size="lg" className="h-11 px-4 font-semibold md:h-10">
          <UserX data-icon="inline-start" aria-hidden="true" />
          {messages.deactivate}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="break-words">{messages.deactivateTitle(customer.name)}</AlertDialogTitle>
          <AlertDialogDescription>{messages.deactivateDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription className="text-destructive">
              {errors.map((message, index) => (
                <p key={index}>{message}</p>
              ))}
            </AlertDescription>
          </Alert>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deactivate.isPending}>{messages.cancel}</AlertDialogCancel>
          <Button type="button" variant="destructive" disabled={deactivate.isPending} onClick={confirm}>
            {deactivate.isPending && <Spinner aria-hidden="true" role="presentation" />}
            {deactivate.isPending ? messages.deactivating : messages.deactivateConfirm}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

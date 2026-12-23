import { UserCheck } from 'lucide-react'
import { useActivateCustomer } from '@/features/customers/hooks/use-customer-mutations'
import { customerActionsMessages } from '@/features/customers/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { Button } from '@/shared/ui/button'
import { Spinner } from '@/shared/ui/spinner'

type ReactivateCustomerButtonProps = {
  customerId: string
}

export function ReactivateCustomerButton({ customerId }: ReactivateCustomerButtonProps) {
  const activate = useActivateCustomer(customerId)
  const messages = customerActionsMessages
  const errors = activate.isError ? getErrorMessages(activate.error) : []

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="h-11 px-4 font-semibold md:h-10"
        disabled={activate.isPending}
        onClick={() => activate.mutate()}
      >
        {activate.isPending ? (
          <Spinner aria-hidden="true" role="presentation" />
        ) : (
          <UserCheck data-icon="inline-start" aria-hidden="true" />
        )}
        {activate.isPending ? messages.reactivating : messages.reactivate}
      </Button>
      {errors.length > 0 && (
        <p role="alert" className="text-sm text-destructive">
          {errors.join(' ')}
        </p>
      )}
    </div>
  )
}

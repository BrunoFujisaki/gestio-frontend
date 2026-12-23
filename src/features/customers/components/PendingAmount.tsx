import { customersMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { cn } from '@/shared/lib/utils'

type PendingAmountProps = {
  amount: number
  className?: string
}

export function PendingAmount({ amount, className }: PendingAmountProps) {
  if (amount === 0) {
    return <span className={cn('text-muted-foreground', className)}>{customersMessages.nothingPending}</span>
  }

  return <span className={cn('font-semibold tabular-nums', className)}>{formatCurrency(amount)}</span>
}

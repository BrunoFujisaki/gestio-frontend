import type { SaleSummary } from '@/features/sales/api/list-sales'
import { salesMessages } from '@/features/sales/messages'
import { formatCurrency } from '@/shared/lib/format-currency'

type SalePendingAmountProps = {
  sale: Pick<SaleSummary, 'status' | 'pendingAmount'>
}

export function SalePendingAmount({ sale }: SalePendingAmountProps) {
  if (sale.status === 'Canceled') {
    return <span className="text-muted-foreground">{salesMessages.noValue}</span>
  }

  if (sale.pendingAmount === 0) {
    return <span className="text-muted-foreground">{salesMessages.settled}</span>
  }

  return <span className="font-semibold tabular-nums">{formatCurrency(sale.pendingAmount)}</span>
}

import type { SaleStatus } from '@/features/sales/api/list-sales'
import { salesMessages } from '@/features/sales/messages'
import { Badge } from '@/shared/ui/badge'

type SaleStatusBadgeProps = {
  status: SaleStatus
}

const statusClasses: Record<SaleStatus, string> = {
  Open: 'bg-status-partial text-status-partial-foreground',
  Finalized: 'bg-status-paid text-status-paid-foreground',
  Canceled: '',
}

export function SaleStatusBadge({ status }: SaleStatusBadgeProps) {
  return (
    <Badge variant={status === 'Canceled' ? 'outline' : 'default'} className={statusClasses[status]}>
      {salesMessages.status[status]}
    </Badge>
  )
}

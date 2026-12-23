import type { CustomerSale } from '@/features/customers/api/list-customer-sales'
import { customerDetailMessages } from '@/features/customers/messages'
import { Badge } from '@/shared/ui/badge'

type SaleStatusBadgeProps = {
  sale: Pick<CustomerSale, 'status' | 'paymentStatus'>
}

export function SaleStatusBadge({ sale }: SaleStatusBadgeProps) {
  const labels = customerDetailMessages.saleStatus

  if (sale.status === 'Canceled') {
    return <Badge variant="outline">{labels.canceled}</Badge>
  }

  if (sale.status === 'Finalized' || sale.paymentStatus === 'Paid') {
    return <Badge className="bg-status-paid text-status-paid-foreground">{labels.paid}</Badge>
  }

  if (sale.paymentStatus === 'Partial') {
    return <Badge className="bg-status-partial text-status-partial-foreground">{labels.partial}</Badge>
  }

  return <Badge className="bg-status-pending text-status-pending-foreground">{labels.pending}</Badge>
}

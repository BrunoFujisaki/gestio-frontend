import type { SaleSummary } from '@/features/sales/api/list-sales'
import { salesMessages } from '@/features/sales/messages'

type SaleCustomerProps = {
  sale: Pick<SaleSummary, 'customerName'>
}

export function SaleCustomer({ sale }: SaleCustomerProps) {
  if (sale.customerName === null) {
    return <span className="block truncate text-muted-foreground">{salesMessages.walkInSale}</span>
  }

  return (
    <span className="block truncate font-semibold" title={sale.customerName}>
      {sale.customerName}
    </span>
  )
}

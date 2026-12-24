import type { SaleSummary } from '@/features/sales/api/list-sales'
import { SaleCustomer } from '@/features/sales/components/SaleCustomer'
import { SaleStatusBadge } from '@/features/sales/components/SaleStatusBadge'
import { salesMessages } from '@/features/sales/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate } from '@/shared/lib/format-date'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

type SalesCardListProps = {
  sales: SaleSummary[]
}

export function SalesCardList({ sales }: SalesCardListProps) {
  const messages = salesMessages

  return (
    <ul className="flex flex-col gap-3 md:hidden">
      {sales.map((sale) => (
        <li key={sale.id}>
          <Card size="sm">
            <CardHeader className="flex flex-row items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <CardTitle className="min-w-0 text-base">
                  <SaleCustomer sale={sale} />
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {messages.saleNumber(sale.number)} · {formatDate(sale.createdAt)} ·{' '}
                  {messages.itemCount(sale.itemCount)}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-lg font-bold tabular-nums">{formatCurrency(sale.total)}</span>
                <SaleStatusBadge status={sale.status} />
              </div>
            </CardHeader>
            {sale.status !== 'Canceled' && sale.pendingAmount > 0 && (
              <CardContent>
                <p className="text-sm font-semibold tabular-nums">
                  {messages.pendingAmount(formatCurrency(sale.pendingAmount))}
                </p>
              </CardContent>
            )}
          </Card>
        </li>
      ))}
    </ul>
  )
}

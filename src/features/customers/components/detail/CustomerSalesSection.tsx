import { useState } from 'react'
import { SaleStatusBadge } from '@/features/customers/components/detail/SaleStatusBadge'
import { SectionEmpty, SectionError, SectionSkeleton } from '@/features/customers/components/detail/SectionState'
import { SectionPager } from '@/features/customers/components/detail/SectionPager'
import { customerSectionPageSize, useCustomerSales } from '@/features/customers/hooks/use-customer-sales'
import { customerDetailMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate } from '@/shared/lib/format-date'
import type { PeriodParams } from '@/shared/lib/period'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

type CustomerSalesSectionProps = {
  customerId: string
  period: PeriodParams
  isPeriodActive: boolean
}

export function CustomerSalesSection({ customerId, period, isPeriodActive }: CustomerSalesSectionProps) {
  const [page, setPage] = useState(1)
  const { data, error, isPending, isError, refetch } = useCustomerSales(customerId, period, page)
  const totalPages = data ? Math.ceil(data.totalItems / customerSectionPageSize) : 0
  const messages = customerDetailMessages

  return (
    <Card size="sm" className="min-w-0">
      <section aria-labelledby="customer-sales-title" className="flex flex-col gap-(--card-spacing)">
        <CardHeader>
          <CardTitle id="customer-sales-title" className="text-base font-semibold">
            <h2>{messages.salesTitle}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {isPending && <SectionSkeleton />}
          {isError && <SectionError title={messages.salesError} error={error} onRetry={() => void refetch()} />}
          {!isError && data && data.totalItems === 0 && (
            <SectionEmpty message={isPeriodActive ? messages.salesEmptyInPeriod : messages.salesEmpty} />
          )}
          {!isError && data && data.items.length > 0 && (
            <ul>
              {data.items.map((sale) => (
                <li
                  key={sale.id}
                  className="flex items-center justify-between gap-3 border-b py-3 first:pt-0 last:border-b-0"
                >
                  <div className="min-w-0">
                    <p className="font-semibold">{messages.saleNumber(sale.number)}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(sale.createdAt)} · {messages.itemCount(sale.itemCount)}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-semibold tabular-nums">{formatCurrency(sale.total)}</span>
                    <div className="flex items-center gap-2">
                      {sale.pendingAmount > 0 && (
                        <span className="text-sm text-muted-foreground tabular-nums">
                          {messages.pendingAmount(formatCurrency(sale.pendingAmount))}
                        </span>
                      )}
                      <SaleStatusBadge sale={sale} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {!isError && (
            <SectionPager
              label={messages.pagerLabel(messages.salesTitle)}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          )}
        </CardContent>
      </section>
    </Card>
  )
}

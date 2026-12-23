import { Link, useLocation } from 'react-router'
import type { CustomerListItem } from '@/features/customers/api/list-customers'
import { PendingAmount } from '@/features/customers/components/PendingAmount'
import { customersMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { formatDate } from '@/shared/lib/format-date'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card'

type CustomersCardListProps = {
  customers: CustomerListItem[]
}

type DetailProps = {
  label: string
  value: string
}

function Detail({ label, value }: DetailProps) {
  return (
    <div className="flex gap-1">
      <dt>{label}:</dt>
      <dd className="text-foreground tabular-nums">{value}</dd>
    </div>
  )
}

export function CustomersCardList({ customers }: CustomersCardListProps) {
  const { search } = useLocation()

  return (
    <ul className="flex flex-col gap-3 md:hidden">
      {customers.map((customer) => (
        <li key={customer.id}>
          <Card
            size="sm"
            className="relative transition-colors hover:bg-accent has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-ring/50"
          >
            <CardHeader>
              <CardTitle className="truncate text-base font-semibold">
                <Link
                  to={`/clientes/${customer.id}`}
                  state={{ listSearch: search }}
                  className="outline-none after:absolute after:inset-0"
                >
                  {customer.name}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-medium text-muted-foreground">{customersMessages.periodSummaryLabel}</p>
                <dl className="grid grid-cols-3 gap-2">
                  <div className="flex min-w-0 flex-col">
                    <dt className="text-muted-foreground">{customersMessages.purchasedLabel}</dt>
                    <dd className="truncate tabular-nums">{formatCurrency(customer.purchasedInPeriod)}</dd>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <dt className="text-muted-foreground">{customersMessages.paidLabel}</dt>
                    <dd className="truncate tabular-nums">{formatCurrency(customer.paidInPeriod)}</dd>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <dt className="text-muted-foreground">{customersMessages.pendingLabel}</dt>
                    <dd className="truncate">
                      <PendingAmount amount={customer.pendingInPeriod} />
                    </dd>
                  </div>
                </dl>
              </div>
              <dl className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                <Detail
                  label={customersMessages.cpfLabel}
                  value={customer.maskedCpf ?? customersMessages.cpfMissing}
                />
                <Detail label={customersMessages.createdAtLabel} value={formatDate(customer.createdAt)} />
              </dl>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  )
}

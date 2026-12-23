import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { CustomerDetail } from '@/features/customers/api/get-customer'
import { CustomerActions } from '@/features/customers/components/detail/CustomerActions'
import { customerDetailMessages } from '@/features/customers/messages'
import { formatCpfInput } from '@/shared/lib/format-cpf'
import { formatMonthYear } from '@/shared/lib/format-date'
import { Badge } from '@/shared/ui/badge'
import { Skeleton } from '@/shared/ui/skeleton'

type BackLinkProps = {
  to: string
}

export function BackToCustomersLink({ to }: BackLinkProps) {
  return (
    <Link
      to={to}
      className="flex w-fit items-center gap-1 rounded-sm font-semibold text-link hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <ChevronLeft className="size-4" aria-hidden="true" />
      {customerDetailMessages.backToList}
    </Link>
  )
}

type CustomerDetailHeaderProps = {
  customer: CustomerDetail | undefined
  backTo: string
}

export function CustomerDetailHeader({ customer, backTo }: CustomerDetailHeaderProps) {
  const messages = customerDetailMessages

  return (
    <header className="flex flex-col gap-1.5">
      <BackToCustomersLink to={backTo} />
      {customer ? (
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl leading-tight font-bold tracking-tight break-words">{customer.name}</h1>
              {!customer.isActive && <Badge variant="outline">{messages.inactive}</Badge>}
            </div>
            <p className="text-muted-foreground">
              <span className="tabular-nums">
                {customer.cpf ? messages.cpf(formatCpfInput(customer.cpf)) : messages.cpfMissing}
              </span>
              {' · '}
              {messages.customerSince(formatMonthYear(customer.createdAt))}
            </p>
          </div>
          <CustomerActions customer={customer} />
        </div>
      ) : (
        <div aria-hidden="true" className="flex flex-col gap-2">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-5 w-80" />
        </div>
      )}
    </header>
  )
}

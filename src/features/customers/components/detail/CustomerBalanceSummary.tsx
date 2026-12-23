import { RotateCw } from 'lucide-react'
import { useCustomerBalance } from '@/features/customers/hooks/use-customer'
import { customerDetailMessages } from '@/features/customers/messages'
import { formatCurrency } from '@/shared/lib/format-currency'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'

type CustomerBalanceSummaryProps = {
  customerId: string
  notes: string | null | undefined
}

export function CustomerBalanceSummary({ customerId, notes }: CustomerBalanceSummaryProps) {
  const { data, isPending, isError, refetch } = useCustomerBalance(customerId)
  const messages = customerDetailMessages

  return (
    <section
      aria-label={messages.summaryLabel}
      className="flex flex-col gap-6 rounded-xl bg-hero px-6 py-5 text-hero-foreground md:flex-row md:items-center md:gap-12 md:px-7 md:py-6"
    >
      <div className="flex flex-col gap-1">
        <span className="text-hero-muted">{messages.balanceLabel}</span>
        {isPending && <Skeleton aria-hidden="true" className="h-10 w-48 bg-hero-foreground/15" />}
        {isError && (
          <div className="flex flex-col items-start gap-2">
            <span role="alert">{messages.balanceError}</span>
            <Button variant="secondary" size="sm" onClick={() => void refetch()}>
              <RotateCw data-icon="inline-start" aria-hidden="true" />
              {messages.retry}
            </Button>
          </div>
        )}
        {data && (
          <span className="text-4xl leading-tight font-bold tracking-tight tabular-nums">
            {data.balance === 0 ? messages.nothingOwed : formatCurrency(data.balance)}
          </span>
        )}
        <span className="text-sm text-hero-muted">{messages.balanceHint}</span>
      </div>
      {notes && (
        <div className="flex min-w-0 flex-col gap-1 border-t border-hero-foreground/20 pt-4 md:max-w-xl md:border-t-0 md:border-l md:pt-0 md:pl-12">
          <span className="text-hero-muted">{messages.notesLabel}</span>
          <p className="whitespace-pre-line">{notes}</p>
        </div>
      )}
    </section>
  )
}

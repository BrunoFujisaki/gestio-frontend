import { RotateCw, UserX } from 'lucide-react'
import { useLocation, useParams } from 'react-router'
import { BackToCustomersLink, CustomerDetailHeader } from '@/features/customers/components/detail/CustomerDetailHeader'
import { CustomerBalanceSummary } from '@/features/customers/components/detail/CustomerBalanceSummary'
import { CustomerSalesSection } from '@/features/customers/components/detail/CustomerSalesSection'
import { CustomerTransactionsSection } from '@/features/customers/components/detail/CustomerTransactionsSection'
import { useCustomer } from '@/features/customers/hooks/use-customer'
import { useCustomerPeriod } from '@/features/customers/hooks/use-customer-period'
import { customerDetailMessages } from '@/features/customers/messages'
import { getErrorMessages, isNotFound } from '@/shared/api/errors'
import { ClearFiltersButton, DateRangeFilter, FilterCard, FilterRow } from '@/shared/components/filters'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'

const customersPath = '/clientes'

function readListSearch(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'listSearch' in state) {
    const { listSearch } = state as { listSearch: unknown }
    if (typeof listSearch === 'string' && listSearch.startsWith('?')) {
      return listSearch
    }
  }
  return ''
}

export function CustomerDetailPage() {
  const { customerId = '' } = useParams()
  const location = useLocation()
  const backTo = `${customersPath}${readListSearch(location.state)}`
  const customerQuery = useCustomer(customerId)
  const period = useCustomerPeriod()
  const messages = customerDetailMessages

  if (customerQuery.isError && isNotFound(customerQuery.error)) {
    return (
      <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <UserX aria-hidden="true" />
            </EmptyMedia>
            <EmptyTitle>{messages.notFoundTitle}</EmptyTitle>
            <EmptyDescription>{messages.notFoundDescription}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <BackToCustomersLink to={backTo} />
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  if (customerQuery.isError) {
    return (
      <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
        <BackToCustomersLink to={backTo} />
        <Alert variant="destructive">
          <AlertTitle>{messages.loadErrorTitle}</AlertTitle>
          <AlertDescription>
            {getErrorMessages(customerQuery.error).map((message) => (
              <p key={message}>{message}</p>
            ))}
            <Button
              variant="outline"
              className="mt-3"
              onClick={() => void customerQuery.refetch()}
              disabled={customerQuery.isRefetching}
            >
              <RotateCw data-icon="inline-start" aria-hidden="true" />
              {messages.retry}
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <CustomerDetailHeader customer={customerQuery.data} backTo={backTo} />

      <CustomerBalanceSummary customerId={customerId} notes={customerQuery.data?.notes} />

      <FilterCard label={messages.filtersLabel}>
        <FilterRow>
          <DateRangeFilter
            label={messages.periodLabel}
            from={period.from}
            to={period.to}
            onFromChange={period.setFrom}
            onToChange={period.setTo}
          />
          {period.isActive && <ClearFiltersButton onClick={period.clear} />}
        </FilterRow>
      </FilterCard>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <CustomerSalesSection
          key={`sales-${period.key}`}
          customerId={customerId}
          period={period.params}
          isPeriodActive={period.isActive}
        />
        <CustomerTransactionsSection
          key={`transactions-${period.key}`}
          customerId={customerId}
          period={period.params}
          isPeriodActive={period.isActive}
        />
      </div>
    </div>
  )
}

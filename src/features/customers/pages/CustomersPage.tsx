import { RotateCw, SearchX, Users, X } from 'lucide-react'
import { Navigate } from 'react-router'
import { CustomersCardList } from '@/features/customers/components/CustomersCardList'
import { CustomersFilters } from '@/features/customers/components/CustomersFilters'
import { CustomersListSkeleton } from '@/features/customers/components/CustomersListSkeleton'
import { CustomersTable } from '@/features/customers/components/CustomersTable'
import { NewCustomerButton } from '@/features/customers/components/NewCustomerButton'
import { toListCustomersParams, useCustomerFilters } from '@/features/customers/hooks/use-customer-filters'
import { customersPageSize, useCustomers } from '@/features/customers/hooks/use-customers'
import { customersMessages } from '@/features/customers/messages'
import { ApiError, getErrorMessages } from '@/shared/api/errors'
import { ListPagination } from '@/shared/components/ListPagination'
import { useDebouncedValue } from '@/shared/lib/hooks/use-debounced-value'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'

const nameSearchDelayMs = 400

export function CustomersPage() {
  const { filters, requestedPage, setFilters, clearFilters, pageHref, isFiltering, hasActiveFilters } =
    useCustomerFilters()
  const page = requestedPage ?? 1
  const debouncedName = useDebouncedValue(filters.name, nameSearchDelayMs)
  const params = toListCustomersParams({ ...filters, name: debouncedName }, page)
  const { data, error, isPending, isError, refetch, isRefetching } = useCustomers(params)

  if (requestedPage === null) {
    return <Navigate to={pageHref(1)} replace />
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.totalItems / customersPageSize)) : 1
  if (!isError && data && data.page === page && page > totalPages) {
    return <Navigate to={pageHref(totalPages)} replace />
  }

  const isCpfError = isError && error instanceof ApiError && error.status === 400 && params.cpf !== undefined
  const cpfErrors = isCpfError ? getErrorMessages(error) : []
  const showList = !isError && data

  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-tight font-bold tracking-tight">{customersMessages.title}</h1>
          {showList && <p className="text-muted-foreground">{customersMessages.count(data.totalItems)}</p>}
        </div>
        <NewCustomerButton />
      </header>

      <CustomersFilters
        filters={filters}
        onChange={setFilters}
        onClear={clearFilters}
        showClear={hasActiveFilters}
        cpfErrors={cpfErrors}
      />

      {isPending && <CustomersListSkeleton />}

      {isError && !isCpfError && (
        <Alert variant="destructive">
          <AlertTitle>{customersMessages.loadErrorTitle}</AlertTitle>
          <AlertDescription>
            {getErrorMessages(error).map((message) => (
              <p key={message}>{message}</p>
            ))}
            <Button
              variant="outline"
              className="mt-3"
              onClick={() => void refetch()}
              disabled={isRefetching}
            >
              <RotateCw data-icon="inline-start" aria-hidden="true" />
              {customersMessages.retry}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {showList && data.totalItems === 0 && (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              {isFiltering ? <SearchX aria-hidden="true" /> : <Users aria-hidden="true" />}
            </EmptyMedia>
            <EmptyTitle>{isFiltering ? customersMessages.noResultsTitle : customersMessages.emptyTitle}</EmptyTitle>
            <EmptyDescription>
              {isFiltering ? customersMessages.noResultsDescription : customersMessages.emptyDescription}
            </EmptyDescription>
          </EmptyHeader>
          {isFiltering && (
            <EmptyContent>
              <Button variant="outline" onClick={clearFilters}>
                <X data-icon="inline-start" aria-hidden="true" />
                {customersMessages.clearFilters}
              </Button>
            </EmptyContent>
          )}
        </Empty>
      )}

      {showList && data.items.length > 0 && (
        <>
          <CustomersTable customers={data.items} />
          <CustomersCardList customers={data.items} />
          {totalPages > 1 && (
            <ListPagination
              label={customersMessages.paginationLabel}
              page={page}
              totalPages={totalPages}
              pageHref={pageHref}
            />
          )}
        </>
      )}
    </div>
  )
}

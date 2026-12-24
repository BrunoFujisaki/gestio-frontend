import { ReceiptText, RotateCw, SearchX, X } from 'lucide-react'
import { Navigate } from 'react-router'
import { SalesCardList } from '@/features/sales/components/SalesCardList'
import { SalesFilters } from '@/features/sales/components/SalesFilters'
import { SalesListSkeleton } from '@/features/sales/components/SalesListSkeleton'
import { SalesTable } from '@/features/sales/components/SalesTable'
import { toListSalesParams, useSaleFilters } from '@/features/sales/hooks/use-sale-filters'
import { salesPageSize, useSales } from '@/features/sales/hooks/use-sales'
import { salesMessages } from '@/features/sales/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { ListPagination } from '@/shared/components/ListPagination'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'

export function SalesPage() {
  const { filters, requestedPage, setFilters, clearFilters, pageHref, isFiltering } = useSaleFilters()
  const page = requestedPage ?? 1
  const params = toListSalesParams(filters, page)
  const { data, error, isPending, isError, refetch, isRefetching } = useSales(params)
  const messages = salesMessages

  if (requestedPage === null) {
    return <Navigate to={pageHref(1)} replace />
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.totalItems / salesPageSize)) : 1
  if (!isError && data && data.page === page && page > totalPages) {
    return <Navigate to={pageHref(totalPages)} replace />
  }

  const showList = !isError && data

  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl leading-tight font-bold tracking-tight">{messages.title}</h1>
        <p className="text-muted-foreground">
          {showList && `${messages.count(data.totalItems)} · `}
          {messages.subtitle}
        </p>
      </header>

      <SalesFilters filters={filters} onChange={setFilters} onClear={clearFilters} showClear={isFiltering} />

      {isPending && <SalesListSkeleton />}

      {isError && (
        <Alert variant="destructive">
          <AlertTitle>{messages.loadErrorTitle}</AlertTitle>
          <AlertDescription>
            {getErrorMessages(error).map((message) => (
              <p key={message}>{message}</p>
            ))}
            <Button variant="outline" className="mt-3" onClick={() => void refetch()} disabled={isRefetching}>
              <RotateCw data-icon="inline-start" aria-hidden="true" />
              {messages.retry}
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {showList && data.totalItems === 0 && (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              {isFiltering ? <SearchX aria-hidden="true" /> : <ReceiptText aria-hidden="true" />}
            </EmptyMedia>
            <EmptyTitle>{isFiltering ? messages.noResultsTitle : messages.emptyTitle}</EmptyTitle>
            <EmptyDescription>{isFiltering ? messages.noResultsDescription : messages.emptyDescription}</EmptyDescription>
          </EmptyHeader>
          {isFiltering && (
            <EmptyContent>
              <Button variant="outline" onClick={clearFilters}>
                <X data-icon="inline-start" aria-hidden="true" />
                {messages.clearFilters}
              </Button>
            </EmptyContent>
          )}
        </Empty>
      )}

      {showList && data.items.length > 0 && (
        <>
          <SalesTable sales={data.items} />
          <SalesCardList sales={data.items} />
          {totalPages > 1 && (
            <ListPagination label={messages.paginationLabel} page={page} totalPages={totalPages} pageHref={pageHref} />
          )}
        </>
      )}
    </div>
  )
}

import { Package, RotateCw, SearchX, X } from 'lucide-react'
import { Navigate } from 'react-router'
import { NewProductButton } from '@/features/products/components/NewProductButton'
import { ProductsCardList } from '@/features/products/components/ProductsCardList'
import { ProductsFilters } from '@/features/products/components/ProductsFilters'
import { ProductsListSkeleton } from '@/features/products/components/ProductsListSkeleton'
import { ProductsTable } from '@/features/products/components/ProductsTable'
import { toListProductsParams, useProductFilters } from '@/features/products/hooks/use-product-filters'
import { productsPageSize, useProducts } from '@/features/products/hooks/use-products'
import { productsMessages } from '@/features/products/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { ListPagination } from '@/shared/components/ListPagination'
import { useDebouncedValue } from '@/shared/lib/hooks/use-debounced-value'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'

const nameSearchDelayMs = 400

export function ProductsPage() {
  const { filters, requestedPage, setFilters, clearFilters, pageHref, isFiltering } = useProductFilters()
  const page = requestedPage ?? 1
  const debouncedName = useDebouncedValue(filters.name, nameSearchDelayMs)
  const params = toListProductsParams({ ...filters, name: debouncedName }, page)
  const { data, error, isPending, isError, refetch, isRefetching } = useProducts(params)
  const messages = productsMessages

  if (requestedPage === null) {
    return <Navigate to={pageHref(1)} replace />
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.totalItems / productsPageSize)) : 1
  if (!isError && data && data.page === page && page > totalPages) {
    return <Navigate to={pageHref(totalPages)} replace />
  }

  const showList = !isError && data

  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-tight font-bold tracking-tight">{messages.title}</h1>
          <p className="text-muted-foreground">
            {showList && `${messages.count(data.totalItems)} · `}
            {messages.subtitle}
          </p>
        </div>
        <NewProductButton />
      </header>

      <ProductsFilters filters={filters} onChange={setFilters} onClear={clearFilters} showClear={isFiltering} />

      {isPending && <ProductsListSkeleton />}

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
              {isFiltering ? <SearchX aria-hidden="true" /> : <Package aria-hidden="true" />}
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
          <ProductsTable products={data.items} />
          <ProductsCardList products={data.items} />
          {totalPages > 1 && (
            <ListPagination label={messages.paginationLabel} page={page} totalPages={totalPages} pageHref={pageHref} />
          )}
        </>
      )}
    </div>
  )
}

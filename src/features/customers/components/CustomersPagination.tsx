import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { customersMessages } from '@/features/customers/messages'
import { Button } from '@/shared/ui/button'
import { Pagination, PaginationContent, PaginationItem } from '@/shared/ui/pagination'

type CustomersPaginationProps = {
  page: number
  totalPages: number
  pageHref: (page: number) => string
}

export function CustomersPagination({ page, totalPages, pageHref }: CustomersPaginationProps) {
  const hasPrevious = page > 1
  const hasNext = page < totalPages

  return (
    <Pagination aria-label={customersMessages.paginationLabel}>
      <PaginationContent className="w-full justify-between gap-3 sm:w-auto sm:justify-center">
        <PaginationItem>
          {hasPrevious ? (
            <Button asChild variant="outline">
              <Link to={pageHref(page - 1)} aria-label={customersMessages.previousPageLabel}>
                <ChevronLeft data-icon="inline-start" aria-hidden="true" />
                {customersMessages.previousPage}
              </Link>
            </Button>
          ) : (
            <Button variant="outline" disabled aria-label={customersMessages.previousPageLabel}>
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              {customersMessages.previousPage}
            </Button>
          )}
        </PaginationItem>
        <PaginationItem className="text-sm text-muted-foreground tabular-nums">
          {customersMessages.pageStatus(page, totalPages)}
        </PaginationItem>
        <PaginationItem>
          {hasNext ? (
            <Button asChild variant="outline">
              <Link to={pageHref(page + 1)} aria-label={customersMessages.nextPageLabel}>
                {customersMessages.nextPage}
                <ChevronRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button variant="outline" disabled aria-label={customersMessages.nextPageLabel}>
              {customersMessages.nextPage}
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

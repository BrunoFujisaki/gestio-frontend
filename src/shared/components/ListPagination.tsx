import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { sharedMessages } from '@/shared/lib/messages'
import { Button } from '@/shared/ui/button'
import { Pagination, PaginationContent, PaginationItem } from '@/shared/ui/pagination'

type ListPaginationProps = {
  label: string
  page: number
  totalPages: number
  pageHref: (page: number) => string
}

export function ListPagination({ label, page, totalPages, pageHref }: ListPaginationProps) {
  const hasPrevious = page > 1
  const hasNext = page < totalPages
  const messages = sharedMessages

  return (
    <Pagination aria-label={label}>
      <PaginationContent className="w-full justify-between gap-3 sm:w-auto sm:justify-center">
        <PaginationItem>
          {hasPrevious ? (
            <Button asChild variant="outline">
              <Link to={pageHref(page - 1)} aria-label={messages.previousPageLabel}>
                <ChevronLeft data-icon="inline-start" aria-hidden="true" />
                {messages.previousPage}
              </Link>
            </Button>
          ) : (
            <Button variant="outline" disabled aria-label={messages.previousPageLabel}>
              <ChevronLeft data-icon="inline-start" aria-hidden="true" />
              {messages.previousPage}
            </Button>
          )}
        </PaginationItem>
        <PaginationItem className="text-sm text-muted-foreground tabular-nums">
          {messages.pageStatus(page, totalPages)}
        </PaginationItem>
        <PaginationItem>
          {hasNext ? (
            <Button asChild variant="outline">
              <Link to={pageHref(page + 1)} aria-label={messages.nextPageLabel}>
                {messages.nextPage}
                <ChevronRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button variant="outline" disabled aria-label={messages.nextPageLabel}>
              {messages.nextPage}
              <ChevronRight data-icon="inline-end" aria-hidden="true" />
            </Button>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

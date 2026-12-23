import { ChevronLeft, ChevronRight } from 'lucide-react'
import { customerDetailMessages } from '@/features/customers/messages'
import { Button } from '@/shared/ui/button'

type SectionPagerProps = {
  label: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function SectionPager({ label, page, totalPages, onPageChange }: SectionPagerProps) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <nav aria-label={label} className="flex items-center justify-between gap-3 border-t pt-3">
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
        <ChevronLeft data-icon="inline-start" aria-hidden="true" />
        {customerDetailMessages.newerPage}
      </Button>
      <span className="text-sm text-muted-foreground tabular-nums">
        {customerDetailMessages.pageStatus(page, totalPages)}
      </span>
      <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
        {customerDetailMessages.olderPage}
        <ChevronRight data-icon="inline-end" aria-hidden="true" />
      </Button>
    </nav>
  )
}

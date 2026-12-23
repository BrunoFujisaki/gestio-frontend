import { X } from 'lucide-react'
import { filterMessages } from '@/shared/components/filters/messages'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

type ClearFiltersButtonProps = {
  onClick: () => void
  className?: string
}

export function ClearFiltersButton({ onClick, className }: ClearFiltersButtonProps) {
  return (
    <Button variant="ghost" className={cn('self-start md:ml-auto md:self-auto', className)} onClick={onClick}>
      <X data-icon="inline-start" aria-hidden="true" />
      {filterMessages.clearFilters}
    </Button>
  )
}

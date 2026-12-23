import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { Card, CardContent } from '@/shared/ui/card'

type FilterCardProps = {
  label: string
  children: ReactNode
  className?: string
}

export function FilterCard({ label, children, className }: FilterCardProps) {
  return (
    <Card size="sm" className={className}>
      <CardContent>
        <section aria-label={label} className="flex flex-col gap-4">
          {children}
        </section>
      </CardContent>
    </Card>
  )
}

type FilterRowProps = {
  children: ReactNode
  className?: string
}

export function FilterRow({ children, className }: FilterRowProps) {
  return (
    <div className={cn('flex flex-col gap-3 md:flex-row md:flex-wrap md:items-end md:gap-x-6', className)}>
      {children}
    </div>
  )
}

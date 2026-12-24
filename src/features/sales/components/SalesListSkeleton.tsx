import { Skeleton } from '@/shared/ui/skeleton'

const placeholderRows = Array.from({ length: 6 }, (_, index) => index)
const columnWidths = ['w-[8%]', 'w-[13%]', 'flex-1', 'w-[8%]', 'w-[11%]', 'w-[12%]', 'w-[12%]', 'w-[12%]']

export function SalesListSkeleton() {
  return (
    <div aria-hidden="true">
      <ul className="flex flex-col gap-3 md:hidden">
        {placeholderRows.map((card) => (
          <li key={card} className="flex flex-col gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-4 w-36" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>
            <Skeleton className="h-4 w-4/5" />
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
        <div className="flex h-10 items-center border-b bg-muted/50">
          {columnWidths.map((width, column) => (
            <div key={column} className={`${width} px-4`}>
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          ))}
        </div>
        {placeholderRows.map((row) => (
          <div key={row} className="flex h-16 items-center border-b last:border-b-0">
            {columnWidths.map((width, column) => (
              <div key={column} className={`${width} px-4`}>
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

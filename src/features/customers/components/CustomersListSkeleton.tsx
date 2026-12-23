import { Skeleton } from '@/shared/ui/skeleton'

const placeholderRows = Array.from({ length: 5 }, (_, index) => index)
const columnWidths = ['flex-1', 'w-[13%]', 'w-[17%]', 'w-[17%]', 'w-[19%]']

export function CustomersListSkeleton() {
  return (
    <div aria-hidden="true">
      <ul className="flex flex-col gap-3 md:hidden">
        {placeholderRows.map((card) => (
          <li key={card} className="flex flex-col gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10">
            <Skeleton className="h-5 w-3/5" />
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((column) => (
                <div key={column} className="flex flex-col gap-1.5">
                  <Skeleton className="h-3.5 w-2/3" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-36" />
            </div>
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
            <div className="flex flex-1 flex-col gap-2 px-4">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3.5 w-1/3" />
            </div>
            <div className="w-[13%] px-4">
              <Skeleton className="h-4 w-3/4" />
            </div>
            {columnWidths.slice(2).map((width, column) => (
              <div key={column} className={`${width} flex justify-end px-4`}>
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

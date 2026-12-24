import { Skeleton } from '@/shared/ui/skeleton'

const placeholderRows = Array.from({ length: 5 }, (_, index) => index)

export function ProductsListSkeleton() {
  return (
    <div aria-hidden="true">
      <ul className="flex flex-col gap-3 md:hidden">
        {placeholderRows.map((card) => (
          <li key={card} className="flex flex-col gap-3 rounded-xl bg-card p-3 ring-1 ring-foreground/10">
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="h-4 w-4/5" />
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-hidden rounded-xl border bg-card md:block">
        <div className="flex h-10 items-center border-b bg-muted/50">
          <div className="flex-1 px-4">
            <Skeleton className="h-3.5 w-1/3" />
          </div>
          <div className="w-[26%] px-4">
            <Skeleton className="h-3.5 w-1/2" />
          </div>
          <div className="w-[13%] px-4">
            <Skeleton className="h-3.5 w-2/3" />
          </div>
          <div className="w-[10%] px-4">
            <Skeleton className="h-3.5 w-2/3" />
          </div>
          <div className="flex w-[12%] justify-end px-4">
            <Skeleton className="h-3.5 w-2/3" />
          </div>
          <div className="w-[196px] px-4" />
        </div>
        {placeholderRows.map((row) => (
          <div key={row} className="flex h-14 items-center border-b last:border-b-0">
            <div className="flex-1 px-4">
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="w-[26%] px-4">
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="w-[13%] px-4">
              <Skeleton className="h-4 w-3/4" />
            </div>
            <div className="w-[10%] px-4">
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
            <div className="flex w-[12%] justify-end px-4">
              <Skeleton className="h-4 w-2/3" />
            </div>
            <div className="flex w-[196px] justify-end gap-2 px-4">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { RegisterSheet } from '@/app/layout/RegisterSheet'
import { navigationMessages } from '@/app/messages'
import { getActiveDestination, tabItems } from '@/app/navigation'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

export function TabBar() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const active = getActiveDestination(location.pathname)

  useEffect(() => {
    setOpen(false)
  }, [location.key])

  return (
    <nav
      aria-label={navigationMessages.mainNav}
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 items-center border-t bg-card px-2 pt-1.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]"
    >
      {tabItems.map((item) => {
        const Icon = item.icon

        if (item.to === null) {
          return (
            <div key={item.id} className="flex justify-center">
              <RegisterSheet
                open={open}
                onOpenChange={setOpen}
                trigger={
                  <Button
                    type="button"
                    aria-label={item.label}
                    className="size-[54px] rounded-[17px] bg-primary text-primary-foreground"
                  >
                    <Icon aria-hidden="true" className="size-[26px]" />
                  </Button>
                }
              />
            </div>
          )
        }

        const isActive = active !== null && item.activeFor.includes(active)

        return (
          <Link
            key={item.id}
            to={item.to}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'flex h-[54px] min-w-0 flex-col items-center justify-center gap-[3px] rounded-lg text-[13px] outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              isActive ? 'font-bold text-link' : 'font-medium text-muted-foreground',
            )}
          >
            <Icon aria-hidden="true" className="size-6" />
            <span className="max-w-full truncate">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

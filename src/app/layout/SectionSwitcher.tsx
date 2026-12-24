import { Link, useLocation } from 'react-router'
import { getSectionSwitch } from '@/app/navigation'
import { cn } from '@/shared/lib/utils'
import { Button } from '@/shared/ui/button'

export function SectionSwitcher() {
  const { pathname } = useLocation()
  const section = getSectionSwitch(pathname)

  if (!section) {
    return null
  }

  return (
    <nav aria-label={section.label} className="px-4 pt-4">
      <ul className="grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-muted p-1">
        {section.destinations.map((destination) => {
          const isCurrent = destination.path === pathname
          return (
            <li key={destination.id}>
              <Button
                asChild
                variant="ghost"
                className={cn(
                  'h-10 w-full rounded-lg text-base',
                  isCurrent
                    ? 'bg-background font-semibold text-foreground shadow-sm hover:bg-background dark:hover:bg-background'
                    : 'font-medium text-muted-foreground',
                )}
              >
                <Link to={destination.path} aria-current={isCurrent ? 'page' : undefined}>
                  {destination.label}
                </Link>
              </Button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

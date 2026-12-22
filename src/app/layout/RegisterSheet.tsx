import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router'
import { navigationMessages } from '@/app/messages'
import { quickActions } from '@/app/navigation'
import { Button } from '@/shared/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/sheet'

type RegisterSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  trigger: ReactNode
}

export function RegisterSheet({ open, onOpenChange, trigger }: RegisterSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="gap-2 rounded-t-2xl px-3 pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        <SheetHeader className="flex-row items-center justify-between gap-3 px-2 pt-4 pb-1">
          <SheetTitle className="text-xl font-bold tracking-tight">
            {navigationMessages.register}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {navigationMessages.registerDescription}
          </SheetDescription>
          <SheetClose asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              className="size-11"
              aria-label={navigationMessages.close}
            >
              <X aria-hidden="true" className="size-5" />
            </Button>
          </SheetClose>
        </SheetHeader>
        <ul className="flex flex-col gap-1">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <li key={action.id}>
                <Button
                  asChild
                  variant="ghost"
                  className="h-12 w-full justify-start gap-3 px-3 text-base font-semibold"
                >
                  <Link to={action.path} onClick={() => onOpenChange(false)}>
                    <Icon aria-hidden="true" className="size-[22px]" />
                    {action.label}
                  </Link>
                </Button>
              </li>
            )
          })}
        </ul>
      </SheetContent>
    </Sheet>
  )
}

import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { sharedMessages } from '@/shared/lib/messages'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'

type FormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  trigger: ReactNode
  children: ReactNode
}

export function FormDialog({ open, onOpenChange, title, description, trigger, children }: FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent showCloseButton={false} className="gap-5 p-6 sm:max-w-md">
        <DialogHeader className="pr-10">
          <DialogTitle className="text-xl leading-tight font-bold tracking-tight">{title}</DialogTitle>
          <DialogDescription className="sr-only">{description}</DialogDescription>
        </DialogHeader>
        {children}
        <DialogClose asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="absolute top-4 right-4"
            aria-label={sharedMessages.close}
          >
            <X aria-hidden="true" className="size-5" />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

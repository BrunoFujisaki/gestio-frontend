import { sharedMessages } from '@/shared/lib/messages'
import { Spinner } from '@/shared/ui/spinner'

export function FullScreenLoader() {
  return (
    <div role="status" className="flex min-h-dvh items-center justify-center">
      <Spinner aria-hidden="true" role="presentation" className="size-6 text-muted-foreground" />
      <span className="sr-only">{sharedMessages.loading}</span>
    </div>
  )
}

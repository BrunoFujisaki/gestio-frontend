import { RotateCw } from 'lucide-react'
import { customerDetailMessages } from '@/features/customers/messages'
import { getErrorMessages } from '@/shared/api/errors'
import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'

const placeholderRows = Array.from({ length: 4 }, (_, index) => index)

export function SectionSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col">
      {placeholderRows.map((row) => (
        <div key={row} className="flex items-center justify-between gap-3 border-b py-3 last:border-b-0">
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3.5 w-1/2" />
          </div>
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  )
}

type SectionErrorProps = {
  title: string
  error: unknown
  onRetry: () => void
}

export function SectionError({ title, error, onRetry }: SectionErrorProps) {
  return (
    <Alert variant="destructive">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        {getErrorMessages(error).map((message) => (
          <p key={message}>{message}</p>
        ))}
        <Button variant="outline" size="sm" className="mt-3" onClick={onRetry}>
          <RotateCw data-icon="inline-start" aria-hidden="true" />
          {customerDetailMessages.retry}
        </Button>
      </AlertDescription>
    </Alert>
  )
}

type SectionEmptyProps = {
  message: string
}

export function SectionEmpty({ message }: SectionEmptyProps) {
  return <p className="py-6 text-center text-muted-foreground">{message}</p>
}

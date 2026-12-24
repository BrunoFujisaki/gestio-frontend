import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { sharedMessages } from '@/shared/lib/messages'
import { Card, CardContent } from '@/shared/ui/card'

type FormPageLayoutProps = {
  title: string
  onBack: () => void
  children: ReactNode
}

export function FormPageLayout({ title, onBack, children }: FormPageLayoutProps) {
  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <header className="flex flex-col gap-1.5">
        <button
          type="button"
          onClick={onBack}
          className="flex w-fit cursor-pointer items-center gap-1 rounded-sm font-semibold text-link hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          {sharedMessages.back}
        </button>
        <h1 className="text-3xl leading-tight font-bold tracking-tight">{title}</h1>
      </header>
      <Card className="w-full max-w-xl">
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  )
}

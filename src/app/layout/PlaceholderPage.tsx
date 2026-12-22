import { Construction } from 'lucide-react'
import { navigationMessages } from '@/app/messages'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/shared/ui/empty'

type PlaceholderPageProps = {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="flex w-full flex-col gap-6 px-4 py-6 md:px-6 lg:px-8">
      <h1 className="text-3xl leading-tight font-bold tracking-tight">{title}</h1>
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Construction aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle>{navigationMessages.underConstructionTitle}</EmptyTitle>
          <EmptyDescription>{navigationMessages.underConstructionDescription}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  )
}

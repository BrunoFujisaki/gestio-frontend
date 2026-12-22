import { LogoutButton } from '@/features/auth'
import { sharedMessages } from '@/shared/lib/messages'
import { useAuth } from '@/shared/session/use-auth'
import { ThemeToggle } from '@/shared/theme/ThemeToggle'

export function HomePage() {
  const { user } = useAuth()

  return (
    <div className="min-h-dvh">
      <header className="flex items-center justify-between gap-4 border-b px-4 py-3 sm:px-6">
        <span className="text-xl font-bold tracking-tight">{sharedMessages.brandName}</span>
        <div className="flex min-w-0 items-center gap-3">
          {user && <span className="truncate text-sm text-muted-foreground">{user.name}</span>}
          <ThemeToggle />
          <LogoutButton />
        </div>
      </header>
      <main />
    </div>
  )
}

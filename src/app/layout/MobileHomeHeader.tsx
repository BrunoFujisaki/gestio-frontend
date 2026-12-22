import { LogOut } from 'lucide-react'
import { useLogout } from '@/features/auth'
import { sharedMessages } from '@/shared/lib/messages'
import { ThemeToggle } from '@/shared/theme/ThemeToggle'
import { Button } from '@/shared/ui/button'

export function MobileHomeHeader() {
  const logout = useLogout()

  return (
    <header className="flex items-center justify-between gap-3 px-4 pt-4">
      <span className="text-xl font-bold tracking-tight">{sharedMessages.brandName}</span>
      <div className="flex items-center gap-2">
        <ThemeToggle className="size-11" />
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-11"
          aria-label={sharedMessages.signOut}
          title={sharedMessages.signOut}
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
        >
          <LogOut aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </header>
  )
}

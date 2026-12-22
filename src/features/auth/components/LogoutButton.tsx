import { useLogout } from '@/features/auth/hooks/use-logout'
import { sharedMessages } from '@/shared/lib/messages'
import { Button } from '@/shared/ui/button'

export function LogoutButton() {
  const logoutMutation = useLogout()

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      disabled={logoutMutation.isPending}
      onClick={() => logoutMutation.mutate()}
    >
      {sharedMessages.signOut}
    </Button>
  )
}

import { useMutation } from '@tanstack/react-query'
import { logout } from '@/features/auth/api/logout'
import { useAuth } from '@/shared/session/use-auth'

export function useLogout() {
  const { endSession } = useAuth()

  return useMutation({
    mutationFn: logout,
    onSettled: () => {
      endSession(null)
    },
  })
}

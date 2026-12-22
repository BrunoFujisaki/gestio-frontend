import { useMutation } from '@tanstack/react-query'
import { login } from '@/features/auth/api/login'
import { useAuth } from '@/shared/session/use-auth'

export function useLogin() {
  const { signIn, clearNotice } = useAuth()

  return useMutation({
    mutationFn: login,
    onMutate: () => {
      clearNotice()
    },
    onSuccess: (user) => {
      signIn(user)
    },
  })
}

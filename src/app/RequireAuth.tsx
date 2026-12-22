import { Navigate, Outlet, useLocation } from 'react-router'
import { FullScreenLoader } from '@/shared/components/FullScreenLoader'
import { useAuth } from '@/shared/session/use-auth'

export function RequireAuth() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return <FullScreenLoader />
  }

  if (status === 'unauthenticated') {
    const from = `${location.pathname}${location.search}${location.hash}`
    return <Navigate to="/login" replace state={{ from }} />
  }

  return <Outlet />
}

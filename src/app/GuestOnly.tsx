import { Navigate, Outlet, useLocation } from 'react-router'
import { FullScreenLoader } from '@/shared/components/FullScreenLoader'
import { resolveReturnTo } from '@/shared/session/return-to'
import { useAuth } from '@/shared/session/use-auth'

export function GuestOnly() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return <FullScreenLoader />
  }

  if (status === 'authenticated') {
    return <Navigate to={resolveReturnTo(location.state)} replace />
  }

  return <Outlet />
}

import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { GuestOnly } from '@/app/GuestOnly'
import { AppShell } from '@/app/layout/AppShell'
import { PlaceholderPage } from '@/app/layout/PlaceholderPage'
import { navDestinations, quickActions } from '@/app/navigation'
import { RequireAuth } from '@/app/RequireAuth'
import { LoginPage } from '@/features/auth'

const placeholderRoutes: RouteObject[] = [
  ...navDestinations.map((destination) => ({
    path: destination.path,
    element: <PlaceholderPage title={destination.label} />,
  })),
  ...quickActions.map((action) => ({
    path: action.path,
    element: <PlaceholderPage title={action.title} />,
  })),
]

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <RequireAuth />,
    children: [{ element: <AppShell />, children: placeholderRoutes }],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

import { createBrowserRouter, Navigate } from 'react-router'
import { GuestOnly } from '@/app/GuestOnly'
import { HomePage } from '@/app/HomePage'
import { RequireAuth } from '@/app/RequireAuth'
import { LoginPage } from '@/features/auth'

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [{ path: '/login', element: <LoginPage /> }],
  },
  {
    element: <RequireAuth />,
    children: [{ path: '/', element: <HomePage /> }],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

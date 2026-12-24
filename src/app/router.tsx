import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'
import { GuestOnly } from '@/app/GuestOnly'
import { AppShell } from '@/app/layout/AppShell'
import { PlaceholderPage } from '@/app/layout/PlaceholderPage'
import { navDestinations, quickActions } from '@/app/navigation'
import { RequireAuth } from '@/app/RequireAuth'
import { LoginPage } from '@/features/auth'
import { CustomerDetailPage, CustomersPage, EditCustomerPage, NewCustomerPage } from '@/features/customers'
import { EditProductPage, NewProductPage, ProductsPage } from '@/features/products'
import { SalesPage } from '@/features/sales'

const featureRoutes: RouteObject[] = [
  { path: '/vendas', element: <SalesPage /> },
  { path: '/clientes', element: <CustomersPage /> },
  { path: '/clientes/novo', element: <NewCustomerPage /> },
  { path: '/clientes/:customerId', element: <CustomerDetailPage /> },
  { path: '/clientes/:customerId/editar', element: <EditCustomerPage /> },
  { path: '/produtos', element: <ProductsPage /> },
  { path: '/produtos/novo', element: <NewProductPage /> },
  { path: '/produtos/:productId/editar', element: <EditProductPage /> },
]

const implementedPaths = new Set(featureRoutes.map((route) => route.path))

const placeholderRoutes: RouteObject[] = [
  ...navDestinations
    .filter((destination) => !implementedPaths.has(destination.path))
    .map((destination) => ({
      path: destination.path,
      element: <PlaceholderPage title={destination.label} />,
    })),
  ...quickActions
    .filter((action) => !implementedPaths.has(action.path))
    .map((action) => ({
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
    children: [{ element: <AppShell />, children: [...featureRoutes, ...placeholderRoutes] }],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

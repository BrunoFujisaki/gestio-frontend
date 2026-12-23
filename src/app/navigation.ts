import {
  ArrowDownToLine,
  ArrowUpFromLine,
  HandCoins,
  LayoutDashboard,
  Package,
  Plus,
  ReceiptText,
  ShoppingCart,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { matchPath } from 'react-router'
import { navigationMessages } from '@/app/messages'

export type NavDestinationId = 'dashboard' | 'sales' | 'customers' | 'products' | 'finance' | 'receivables'

export type NavDestination = {
  id: NavDestinationId
  path: string
  label: string
  icon: LucideIcon
}

export type TabItem = {
  id: 'home' | 'sales' | 'register' | 'cash' | 'records'
  label: string
  to: string | null
  activeFor: NavDestinationId[]
  sections?: NavDestinationId[]
  icon: LucideIcon
}

export type SectionSwitch = {
  label: string
  destinations: NavDestination[]
}

export type QuickAction = {
  id: 'newSale' | 'income' | 'expense' | 'receive' | 'newCustomer'
  label: string
  title: string
  path: string
  icon: LucideIcon
}

export const navDestinations: NavDestination[] = [
  { id: 'dashboard', path: '/', label: navigationMessages.dashboard, icon: LayoutDashboard },
  { id: 'sales', path: '/vendas', label: navigationMessages.sales, icon: ReceiptText },
  { id: 'customers', path: '/clientes', label: navigationMessages.customers, icon: Users },
  { id: 'products', path: '/produtos', label: navigationMessages.products, icon: Package },
  { id: 'finance', path: '/financeiro', label: navigationMessages.finance, icon: Wallet },
  { id: 'receivables', path: '/a-receber', label: navigationMessages.receivables, icon: HandCoins },
]

const recordsSections: NavDestinationId[] = ['customers', 'products']

export const tabItems: TabItem[] = [
  { id: 'home', label: navigationMessages.home, to: '/', activeFor: ['dashboard'], icon: LayoutDashboard },
  { id: 'sales', label: navigationMessages.sales, to: '/vendas', activeFor: ['sales'], icon: ReceiptText },
  { id: 'register', label: navigationMessages.register, to: null, activeFor: [], icon: Plus },
  {
    id: 'cash',
    label: navigationMessages.cash,
    to: '/financeiro',
    activeFor: ['finance', 'receivables'],
    icon: Wallet,
  },
  {
    id: 'records',
    label: navigationMessages.records,
    to: '/clientes',
    activeFor: recordsSections,
    sections: recordsSections,
    icon: Users,
  },
]

export const quickActions: QuickAction[] = [
  {
    id: 'newSale',
    label: navigationMessages.newSale,
    title: navigationMessages.newSale,
    path: '/vendas/nova',
    icon: ShoppingCart,
  },
  {
    id: 'income',
    label: navigationMessages.income,
    title: navigationMessages.incomeTitle,
    path: '/financeiro/entrada',
    icon: ArrowDownToLine,
  },
  {
    id: 'expense',
    label: navigationMessages.expense,
    title: navigationMessages.expenseTitle,
    path: '/financeiro/saida',
    icon: ArrowUpFromLine,
  },
  {
    id: 'receive',
    label: navigationMessages.receive,
    title: navigationMessages.receiveTitle,
    path: '/a-receber/recebimento',
    icon: HandCoins,
  },
  {
    id: 'newCustomer',
    label: navigationMessages.newCustomer,
    title: navigationMessages.newCustomerTitle,
    path: '/clientes/novo',
    icon: UserPlus,
  },
]

export const newSaleAction = quickActions[0]

export function getActiveDestination(pathname: string): NavDestinationId | null {
  const match = navDestinations.find((destination) =>
    matchPath({ path: destination.path, end: destination.path === '/' }, pathname),
  )
  return match?.id ?? null
}

export function getSectionSwitch(pathname: string): SectionSwitch | null {
  const current = navDestinations.find((destination) => destination.path === pathname)
  const tab = current ? tabItems.find((item) => item.sections?.includes(current.id)) : undefined
  if (!tab?.sections) {
    return null
  }
  return {
    label: tab.label,
    destinations: tab.sections.flatMap((id) => navDestinations.filter((destination) => destination.id === id)),
  }
}

import { Plus } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { sidebarItemClass, sidebarMenuClass } from '@/app/layout/sidebar-classes'
import { SidebarUserFooter } from '@/app/layout/SidebarUserFooter'
import { navigationMessages } from '@/app/messages'
import { getActiveDestination, navDestinations, newSaleAction } from '@/app/navigation'
import { cn } from '@/shared/lib/utils'
import { sharedMessages } from '@/shared/lib/messages'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/shared/ui/sidebar'

const newSaleClass =
  'justify-center bg-sidebar-primary font-semibold text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground active:bg-sidebar-primary/90 active:text-sidebar-primary-foreground'

export function AppSidebar() {
  const { pathname } = useLocation()
  const active = getActiveDestination(pathname)
  const { state } = useSidebar()
  const collapsed = state === 'collapsed'

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3.5 pt-5 pb-0 group-data-[collapsible=icon]:px-2">
        <div className="flex h-8 items-center px-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          {collapsed ? (
            <>
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-md bg-sidebar-primary text-sm font-bold text-sidebar-primary-foreground"
              >
                {sharedMessages.brandName.charAt(0)}
              </span>
              <span className="sr-only">{sharedMessages.brandName}</span>
            </>
          ) : (
            <span className="text-xl font-bold tracking-tight">{sharedMessages.brandName}</span>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="px-3.5 pt-5 group-data-[collapsible=icon]:px-2">
          <SidebarMenu className={sidebarMenuClass}>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                size="lg"
                tooltip={navigationMessages.newSale}
                className={cn(sidebarItemClass, newSaleClass)}
              >
                <Link to={newSaleAction.path}>
                  <Plus aria-hidden="true" />
                  <span>{navigationMessages.newSale}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="px-3.5 pt-3 group-data-[collapsible=icon]:px-2">
          <nav aria-label={navigationMessages.mainNav}>
            <SidebarMenu className={sidebarMenuClass}>
              {navDestinations.map((destination) => {
                const isActive = active === destination.id
                const Icon = destination.icon
                return (
                  <SidebarMenuItem key={destination.id}>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      isActive={isActive}
                      tooltip={destination.label}
                      className={sidebarItemClass}
                    >
                      <Link to={destination.path} aria-current={isActive ? 'page' : undefined}>
                        <Icon aria-hidden="true" />
                        <span>{destination.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </nav>
        </SidebarGroup>
      </SidebarContent>
      <SidebarUserFooter />
    </Sidebar>
  )
}

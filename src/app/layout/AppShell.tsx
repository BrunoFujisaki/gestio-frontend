import type { CSSProperties } from 'react'
import { Outlet, useLocation } from 'react-router'
import { AppSidebar } from '@/app/layout/AppSidebar'
import { MobileHomeHeader } from '@/app/layout/MobileHomeHeader'
import { SectionSwitcher } from '@/app/layout/SectionSwitcher'
import { TabBar } from '@/app/layout/TabBar'
import { useEditableFocus } from '@/shared/lib/hooks/use-editable-focus'
import { useMediaQuery } from '@/shared/lib/hooks/use-media-query'
import { useIsMobile } from '@/shared/lib/hooks/use-mobile'
import { SidebarInset, SidebarProvider } from '@/shared/ui/sidebar'
import { TooltipProvider } from '@/shared/ui/tooltip'

const sidebarStyle = {
  '--sidebar-width': '14.5rem',
  '--sidebar-width-icon': '4.75rem',
} as CSSProperties

function ignoreOpenChange() {}

export function AppShell() {
  const { pathname } = useLocation()
  const isWide = useMediaQuery('(min-width: 1024px)')
  const isMobile = useIsMobile()
  const editing = useEditableFocus()

  return (
    <TooltipProvider>
      <SidebarProvider open={isWide} onOpenChange={ignoreOpenChange} style={sidebarStyle}>
        <AppSidebar />
        <SidebarInset className="pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">
          {isMobile && pathname === '/' && <MobileHomeHeader />}
          {isMobile && <SectionSwitcher />}
          <Outlet />
        </SidebarInset>
        {isMobile && !editing && <TabBar />}
      </SidebarProvider>
    </TooltipProvider>
  )
}

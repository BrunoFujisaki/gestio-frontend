import { LogOut, Moon, Sun } from 'lucide-react'
import { sidebarItemClass, sidebarMenuClass } from '@/app/layout/sidebar-classes'
import { useLogout } from '@/features/auth'
import { getInitials } from '@/shared/lib/initials'
import { sharedMessages } from '@/shared/lib/messages'
import { useAuth } from '@/shared/session/use-auth'
import { useTheme } from '@/shared/theme/use-theme'
import { Avatar, AvatarFallback } from '@/shared/ui/avatar'
import { Button } from '@/shared/ui/button'
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from '@/shared/ui/sidebar'

export function SidebarUserFooter() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()
  const logout = useLogout()
  const { state } = useSidebar()
  const collapsed = state === 'collapsed'
  const themeLabel = theme === 'light' ? sharedMessages.useDarkTheme : sharedMessages.useLightTheme
  const ThemeIcon = theme === 'light' ? Moon : Sun
  const name = user?.name ?? ''
  const email = user?.email ?? ''

  const avatar = (
    <Avatar className="size-[34px] rounded-lg after:rounded-lg">
      <AvatarFallback className="rounded-lg bg-sidebar-primary text-[13px] font-bold text-sidebar-primary-foreground">
        {getInitials(name, email)}
      </AvatarFallback>
    </Avatar>
  )

  return (
    <SidebarFooter className="gap-3 px-3.5 pb-5 group-data-[collapsible=icon]:px-2">
      <SidebarMenu className={sidebarMenuClass}>
        <SidebarMenuItem>
          <SidebarMenuButton
            type="button"
            size="lg"
            tooltip={themeLabel}
            onClick={toggleTheme}
            className={sidebarItemClass}
          >
            <ThemeIcon aria-hidden="true" />
            <span>{themeLabel}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarSeparator className="mx-0" />
      {collapsed ? (
        <div className="flex flex-col items-center gap-2">
          {avatar}
          <SidebarMenu className={sidebarMenuClass}>
            <SidebarMenuItem>
              <SidebarMenuButton
                type="button"
                size="lg"
                tooltip={sharedMessages.signOut}
                aria-label={sharedMessages.signOut}
                disabled={logout.isPending}
                onClick={() => logout.mutate()}
                className={sidebarItemClass}
              >
                <LogOut aria-hidden="true" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      ) : (
        <div className="flex items-center gap-2.5 px-2">
          {avatar}
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate font-semibold">{name}</div>
            <div className="truncate text-sm text-muted-foreground">{email}</div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9 shrink-0"
            aria-label={sharedMessages.signOut}
            title={sharedMessages.signOut}
            disabled={logout.isPending}
            onClick={() => logout.mutate()}
          >
            <LogOut aria-hidden="true" />
          </Button>
        </div>
      )}
    </SidebarFooter>
  )
}

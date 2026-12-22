import { Moon, Sun } from 'lucide-react'
import { sharedMessages } from '@/shared/lib/messages'
import { useTheme } from '@/shared/theme/use-theme'
import { Button } from '@/shared/ui/button'

type ThemeToggleProps = {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const label = theme === 'light' ? sharedMessages.useDarkTheme : sharedMessages.useLightTheme

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className={className}
    >
      {theme === 'light' ? (
        <Moon aria-hidden="true" className="size-5" />
      ) : (
        <Sun aria-hidden="true" className="size-5" />
      )}
    </Button>
  )
}

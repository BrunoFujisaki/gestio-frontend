import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ThemeContext, type Theme, type ThemeContextValue } from '@/shared/theme/theme-context'

const storageKey = 'gestio-theme'
const darkSchemeQuery = '(prefers-color-scheme: dark)'

function readStoredPreference(): Theme | null {
  try {
    const value = localStorage.getItem(storageKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function writeStoredPreference(theme: Theme): void {
  try {
    localStorage.setItem(storageKey, theme)
  } catch {
    return
  }
}

function readSystemTheme(): Theme {
  return window.matchMedia(darkSchemeQuery).matches ? 'dark' : 'light'
}

type ThemeProviderProps = {
  children: ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [preference, setPreference] = useState<Theme | null>(readStoredPreference)
  const [systemTheme, setSystemTheme] = useState<Theme>(readSystemTheme)

  useEffect(() => {
    const mediaQuery = window.matchMedia(darkSchemeQuery)
    const handleChange = (event: MediaQueryListEvent) => setSystemTheme(event.matches ? 'dark' : 'light')
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const theme = preference ?? systemTheme

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    writeStoredPreference(nextTheme)
    setPreference(nextTheme)
  }, [theme])

  const value = useMemo<ThemeContextValue>(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

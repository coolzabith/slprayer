import { useEffect, useState } from 'react'

export const themeVariants = [
  { id: 'cyan', label: 'Cyan Orbit', colors: ['#00e5ff', '#7b61ff', '#ffd166'] },
  { id: 'emerald', label: 'Emerald Grid', colors: ['#00ff9d', '#00e5ff', '#ffd166'] },
  { id: 'gold', label: 'Solar Gold', colors: ['#ffd166', '#ff7a59', '#00e5ff'] },
  { id: 'violet', label: 'Violet Pulse', colors: ['#7b61ff', '#ff4ecd', '#00e5ff'] },
] as const

export type ThemeVariant = typeof themeVariants[number]['id']

const THEME_KEY = 'slprayer:theme'

const isThemeVariant = (value: string | null): value is ThemeVariant => themeVariants.some(theme => theme.id === value)

export function useThemeVariant() {
  const [theme, setThemeState] = useState<ThemeVariant>(() => {
    if (typeof window === 'undefined') return 'cyan'
    const stored = window.localStorage.getItem(THEME_KEY)
    return isThemeVariant(stored) ? stored : 'cyan'
  })

  useEffect(() => {
    document.body.dataset.theme = theme
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  return { theme, setTheme: setThemeState, themes: themeVariants }
}

'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

import { defaultTheme, themeLocalStorageKey } from './Theme/shared'

// Routes that must always render in light mode regardless of the user's
// stored theme preference or OS color scheme.
const LIGHT_ONLY_PREFIXES = ['/blog']

const resolveTheme = () => {
  const preference = window.localStorage.getItem(themeLocalStorageKey)
  if (preference === 'light' || preference === 'dark') return preference
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  return defaultTheme
}

export const RouteThemeSync: React.FC = () => {
  const pathname = usePathname()

  useEffect(() => {
    const isLightOnly = LIGHT_ONLY_PREFIXES.some(
      (prefix) => pathname === prefix || pathname?.startsWith(`${prefix}/`),
    )
    document.documentElement.setAttribute(
      'data-theme',
      isLightOnly ? 'light' : resolveTheme(),
    )
  }, [pathname])

  return null
}

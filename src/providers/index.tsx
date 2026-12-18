import React from 'react'

import { HeaderThemeProvider } from './HeaderTheme'
import { RouteThemeSync } from './RouteThemeSync'
import { ThemeProvider } from './Theme'

export const Providers: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return (
    <ThemeProvider>
      <RouteThemeSync />
      <HeaderThemeProvider>{children}</HeaderThemeProvider>
    </ThemeProvider>
  )
}

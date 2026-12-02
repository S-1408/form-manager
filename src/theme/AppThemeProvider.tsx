import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { useMemo, type ReactNode } from 'react'
import { getTheme } from './theme'
import { useAppSelector } from '../store/hooks'

type AppThemeProps = {
  children: ReactNode
}

export const AppThemeProvider = ({ children }: AppThemeProps) => {
  // Re-renders only when themeMode changes (selector), not on other ui state changes
  const mode = useAppSelector((state) => state.ui.themeMode)

  // useMemo keeps the same theme reference between renders, so MUI components don't all re-render
  const theme = useMemo(() => getTheme(mode), [mode])

  return (
    <ThemeProvider theme={theme}>
      {/* CSS reset; also applies palette.background.default to <body> */}
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

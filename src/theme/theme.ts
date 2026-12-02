import { createTheme, type PaletteMode } from '@mui/material/styles'

export const getTheme = (mode: PaletteMode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#4f46e5' },
      secondary: { main: '#0ea5e9' },
      neutral: { main: '#64748b' }, //you want a custom colour like theme.palette.neutral.Then TypeScript has to be told about it, through module augmentation. Create src/theme/mui.d.ts:
      ...(mode === 'light'
        ? { background: { default: '#f5f7fb', paper: '#ffffff' } }
        : { background: { default: '#0f172a', paper: '#1e293b' } }),
    },
    shape: { borderRadius: 8 },
    typography: {
      fontFamily: 'Roboto, sans-serif',
      button: { textTransform: 'none' }, // no ALL-CAPS buttons
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true } 
      },
      MuiTextField: {
        defaultProps: { size: 'small', fullWidth: true },
      },
    },
  })
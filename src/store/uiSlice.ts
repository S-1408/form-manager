// UI-only state (filters, toasts etc. come later). Server data lives in React Query, not here.
import type { PaletteMode } from '@mui/material'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type UiState = {
  themeMode: PaletteMode
}

const initialState: UiState = {
  themeMode: 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleThemeMode: (state) => {
      // Looks like mutation, but Immer turns it into an immutable update
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light'
    },
    setThemeMode: (state, action: PayloadAction<PaletteMode>) => {
      state.themeMode = action.payload
    },
  },
})

export const { toggleThemeMode, setThemeMode } = uiSlice.actions
export default uiSlice.reducer

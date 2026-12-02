// UI-only state (filters, toasts etc. come later). Server data lives in React Query, not here.
import type { PaletteMode } from '@mui/material'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { getInitialThemeMode } from './themeStorage'

export type UiState = {
  themeMode: PaletteMode
}

// Reading localStorage here is fine: it runs once, when the store is created, not inside a reducer.
// Saving happens in listenerMiddleware.ts, because reducers must stay pure.
const initialState: UiState = {
  themeMode: getInitialThemeMode(),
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


// what happens when you dispatch

// dispatch(action)
//      │
//      ▼
//  MIDDLEWARE   ← (b) runs here: can see each action as it passes through
//      │
//      ▼
//   REDUCER     ← must stay pure: no localStorage, no API calls
//      │
//      ▼
//  new state
//      │
//      ▼
//  SUBSCRIBERS  ← (a) runs here: "something changed", but not what
// Reducers have to be pure (same input gives the same output, with no side effects), so the code that saves to localStorage has to live either before the reducer (middleware) or after it (a subscriber).
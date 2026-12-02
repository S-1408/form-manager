// Reading and writing the saved theme mode.
// Kept separate from the slice so the reducer file stays pure, and so these helpers are easy to test.
import type { PaletteMode } from '@mui/material'

// One key, defined once, so loading and saving can never drift apart
export const THEME_STORAGE_KEY = 'themeMode'

// Type guard: `v is PaletteMode` tells TypeScript that after this returns true,
// `v` is 'light' | 'dark'. localStorage can hold anything (a user could put 'blue' there),
// so never trust it without checking.
export function isPaletteMode(v: unknown): v is PaletteMode {
  return v === 'light' || v === 'dark'
}

// Picks the starting mode: 1) saved choice, 2) OS preference, 3) light
export function getInitialThemeMode(): PaletteMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (isPaletteMode(saved)) return saved
  } catch {
    // localStorage can throw (storage disabled, some private-browsing modes): fall through
  }

  // jsdom (Jest) has no matchMedia, so check that it exists before calling it
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  return 'light'
}
// try/catch around localStorage: it can throw when storage is disabled or in some private-browsing modes. The app should keep working and simply not remember the choice.

export function saveThemeMode(mode: PaletteMode): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode)
  } catch {
    // If saving fails, the app still works; the choice just isn't remembered
  }
}

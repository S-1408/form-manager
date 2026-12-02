// Side effects that react to specific actions.
// Reducers must be pure (no localStorage, no API calls), so side effects live here instead.
//
// dispatch(action) → middleware (this file sees the action) → reducer → new state
//
// Later this is also the place for things like "when X succeeds, show a toast".
import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit'
import { setThemeMode, toggleThemeMode } from './uiSlice'
import { saveThemeMode } from './themeStorage'
// `import type` is removed at compile time, so importing from ./index here
// does NOT create a runtime circular import (index.ts imports this file).
import type { AppDispatch, RootState } from './index'

export const listenerMiddleware = createListenerMiddleware()

// Typed version of startListening, the same idea as useAppSelector/useAppDispatch:
// without it, listenerApi.getState() would return `unknown`.
const startAppListening = listenerMiddleware.startListening.withTypes<RootState, AppDispatch>()

startAppListening({
  // WHEN: only these two actions. isAnyOf builds a matcher that accepts any of them.
  // (`actionCreator` accepts only one action, so we use `matcher` here.)
  // Other actions, such as future filter keystrokes, never run this effect.
  matcher: isAnyOf(toggleThemeMode, setThemeMode),

  // RUN THIS: the effect runs AFTER the reducer, so getState() already holds the new mode.
  // We read it from state instead of from the action, because toggleThemeMode has no payload.
  effect: (_action, listenerApi) => {
    saveThemeMode(listenerApi.getState().ui.themeMode)
  },
})

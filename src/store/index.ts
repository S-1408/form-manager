// configureStore, RootState, AppDispatch types

import { configureStore } from '@reduxjs/toolkit'
import uiReducer from './uiSlice'
import { listenerMiddleware } from './listenerMiddleware'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
  // getDefaultMiddleware() keeps RTK's built-ins (thunk, plus dev checks for mutation and serializability).
  // We ADD our listener to that list instead of replacing it.
  // prepend = put the listener first, which is what the RTK docs recommend for listener middleware.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// (a) store.subscribe
// This is a basic Redux store method. You give it a function, and Redux calls that function after every dispatched action.


// const unsubscribe = store.subscribe(() => {
//   const state = store.getState()
//   console.log('something changed', state)
// })
// ✅ It's very simple: three lines, nothing new to learn.
// ❌ The callback receives no information about which action ran. It fires for every action. Later, when filters are stored in Redux, typing "john" in the search box will run it four times, and it would write the theme to localStorage each time.
// ❌ To avoid that, you'd have to keep track of the previous value yourself and compare.


// (b) createListenerMiddleware (Redux Toolkit)
// This lets you say: "when this action happens, run this side effect." Here's the shape, using an unrelated example where logging out clears session storage:


// // listenerMiddleware.ts
// import { createListenerMiddleware } from '@reduxjs/toolkit'
// import { userLoggedOut } from './authSlice'

// export const listenerMiddleware = createListenerMiddleware()

// listenerMiddleware.startListening({
//   actionCreator: userLoggedOut,              // WHEN this action fires...
//   effect: (action, listenerApi) => {         // ...run THIS
//     sessionStorage.clear()
//     // listenerApi.getState() gives you the state AFTER the reducer ran
//   },
// })

// // index.ts: plug it into the store
// configureStore({
//   reducer: { ... },
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().prepend(listenerMiddleware.middleware),
// })
// ✅ It runs only for the actions you list, so filter keystrokes won't trigger it.
// ✅ The side-effect logic lives in one clear place, separate from components and reducers.
// ✅ It's the same tool you'd use in production for things like "when a create succeeds, show a toast", which you'll need later anyway.
// ❌ There's slightly more to set up the first time.
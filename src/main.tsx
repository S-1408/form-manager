import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AppThemeProvider } from './theme/AppThemeProvider.tsx'
import { Provider } from 'react-redux'
import { store } from './store/index.ts'

// In development, start the MSW service worker so API calls hit the mock handlers.
// The dynamic import keeps MSW out of the production bundle.
async function enableMocking() {
  // Only in dev, and only when VITE_ENABLE_MOCKS=true (.env.development).
  // The DEV check means mocks can never ship in a production build.
  if (!import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCKS !== 'true') return

  const { worker } = await import('./mocks/browser') //  loads MSW only when it's needed -dynamic import keeps MSW out of the production bundle
  await worker.start({ // Start the service worker and intercept requests and finishes before React renders
    // Let unmocked requests (Vite modules, images, fonts) pass through silently
    onUnhandledFrame: 'bypass',
  })
}
// A good order, from outside in, is: Redux → React Query → Theme → Router.
enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Provider store={store}>
      <AppThemeProvider>
      <App />
      </AppThemeProvider>
      </Provider>
    </StrictMode>,
  )
})

MSW (Mock Service Worker) supports two environments: msw/browser and msw/node.

Both use the same mocking concept and handlers, but they intercept network requests differently depending on where your application runs.


1. msw/browser -Browser environment
Used when your React application runs in a browser.

It uses a Service Worker to intercept network requests

How it works:
React Component

fetch('/api/users')

Browser Service Worker

Intercepts the request

MSW Handler

Returns mocked API response

React Query receives response

// mocks/browser.js
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

// main.jsx
<!-- if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser');

  await worker.start();
}

createRoot(document.getElementById('root')).render(
  <App />
); -->





2. msw/node-Node.js environment
Used when running automated tests in Node.js.

For example:
- Vitest
- Jest
- API integration tests

It does not use a browser Service Worker. Instead, it uses Node.js request interception.


How it works:
Vitest / Jest test

fetch('/api/users')

MSW Node interceptor

Intercepts outgoing requests

MSW Handler

Returns mocked API response

// mocks/server.js
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);

// setupTests.js
import { beforeAll, afterAll, afterEach } from 'vitest';
import { server } from './mocks/server';

beforeAll(() => server.listen({
  onUnhandledFrame: 'error', // MSW v3 name (v2 was onUnhandledRequest),
}));

afterEach(() => server.resetHandlers());

afterAll(() => server.close());


If you use the same handlers array in both msw/browser and msw/node, why do you still need two separate setup files (browser.js and server.js)?

msw/browser needs browser APIs, and msw/node needs Node built-ins like node:http. If you import the wrong one, it breaks: the Node one won't bundle for the browser, and the browser one can't register a service worker in Jest. Splitting the setup into two small files means each environment imports only what it can run. Your mock API is still defined once in handlers.ts, so the dev app and the tests always see the same fake backend.


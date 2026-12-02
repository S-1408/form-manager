import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Browser setup, used by `npm run dev` (started in main.tsx). See msw.md.
export const worker = setupWorker(...handlers);

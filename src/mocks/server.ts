import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Node setup, used by Jest (started in jest.setup.ts). See msw.md.
export const server = setupServer(...handlers);

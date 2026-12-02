import '@testing-library/jest-dom';
import { server } from './src/mocks/server';
import { resetDb } from './src/mocks/handlers/application.handlers';

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));
afterEach(() => {
  server.resetHandlers();
  resetDb();
});
afterAll(() => server.close());
/** @type {import('jest').Config} */
module.exports = {
  // jsdom + Node's fetch/Request/Response globals, which MSW needs
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  // msw v3 is ESM-only, so Jest runs in native ESM mode (see "test" script)
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  transform: {
    '^.+\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.jest.json', useESM: true }],
  },
  testMatch: ['<rootDir>/src/**/*.test.ts?(x)'],
};

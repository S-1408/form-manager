import { applicationHandlers } from "./application.handlers";

export const handlers = [...applicationHandlers];

// Test helper: restores seed data between tests
export { resetDb } from "./application.handlers";

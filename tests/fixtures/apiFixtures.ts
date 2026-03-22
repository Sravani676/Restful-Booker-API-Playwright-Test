/**
 * Custom Playwright test fixtures for API testing
 * Provides the apiClient fixture which wraps the RequestHandler class
 * This allows all tests to access API methods for CRUD operations
 */
import { test as base } from '@playwright/test';
import { RequestHandler } from '../../src/api/requestHandler';

type ApiFixtures = {
  apiClient: RequestHandler;
};

/**
 * Extends base Playwright test with custom API client fixture
 * Automatically instantiates RequestHandler with the native Playwright request context
 */
export const test = base.extend<ApiFixtures>({
  apiClient: async ({ request }, use) => {
    const client = new RequestHandler(request);
    await use(client);
  }
});

export const expect = test.expect;
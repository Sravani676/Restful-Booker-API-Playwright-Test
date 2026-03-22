/**
 * Authentication Token Tests
 * Tests for creating authentication tokens needed to perform protected API operations
 */
import { test, expect } from '../fixtures/apiFixtures';

/**
 * Validates that valid credentials successfully generate an authentication token
 * Token is required for modifying/deleting bookings
 */
test('should create auth token with valid credentials', async ({ apiClient }) => {
  const token = await apiClient.createToken('admin', 'password123');
  expect(token).toBeTruthy();
});

/**
 * Validates that invalid credentials return appropriate error message
 * Ensures the API properly rejects unauthorized access attempts
 */
test('create auth token with valid credentials should return bad credentials response', async ({ apiClient }) => {
  const response = await apiClient.createToken('admin', 'password', false);
  expect(response).toEqual('Bad credentials');
});

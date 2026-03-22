/**
 * Zod schemas for authentication validation
 * Used to validate token responses and error messages from the auth endpoint
 */
import { z } from 'zod';

/**
 * Schema for successful token creation response
 * Contains the authentication token string used in subsequent requests
 */
export const tokenSchema = z.object({
  token: z.string()
});

/**
 * Schema for authentication error response
 * Returned when credentials are invalid
 */
export const authErrorSchema = z.object({
  reason: z.string()
});
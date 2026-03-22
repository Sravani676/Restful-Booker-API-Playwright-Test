/**
 * API Request Handler
 * Wraps Playwright's APIRequestContext to provide type-safe methods for interacting with the Restful Booker API
 * Handles request/response validation using Zod schemas and provides consistent error handling
 */
import { APIRequestContext, expect } from '@playwright/test';
import { endpoints } from './endpoints';
import { bookingSchema, bookingResponseSchema } from '../schemas/booking.schema';
import { authErrorSchema, tokenSchema } from '../schemas/auth.schema';

/**
 * RequestHandler class provides methods for all Restful Booker API operations
 * Automatically validates responses against predefined schemas
 * Includes authentication handling and proper HTTP status code verification
 */
export class RequestHandler {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * Generic response parser that handles both JSON and text content types
   * @param response - The Playwright APIResponse object
   * @returns Parsed JSON object or plain text string depending on content type
   */
  private async parseResponse(response: any) {
    const contentType = response.headers()['content-type'] || '';
    
    if (contentType.includes('application/json')) {
      return await response.json();
    } else {
      return await response.text();
    }
  }

  /**
   * Creates an authentication token by posting credentials to the API
   * @param username - The username for authentication (e.g., 'admin')
   * @param password - The password for authentication
   * @param validCreds - If true, expects a token response; if false, expects error response
   * @returns The authentication token string or error reason message
   * @throws If the API response does not match expected schema
   */
  async createToken(username: string, password: string, validCreds: boolean = true) {
    let parsed: any
    const res = await this.request.post(endpoints.createToken, {
      data: { username, password }
    });

    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    if (validCreds) {
        parsed = tokenSchema.parse(body);
        return parsed.token;

    } else {
        parsed = authErrorSchema.parse(body)
        return parsed.reason
    }
  }

  /**
   * Creates a new booking with the provided details
   * @param payload - Booking data containing firstname, lastname, totalprice, depositpaid, bookingdates, and optional additionalneeds
   * @returns BookingResponse containing the bookingid and full booking details
   * @throws If payload validation fails or API returns non-OK status
   */
  async createBooking(payload: unknown) {
    const parsedPayload = bookingSchema.parse(payload);

    const res = await this.request.post(endpoints.booking, {
      data: parsedPayload
    });

    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    return bookingResponseSchema.parse(body);
  }

  /**
   * Retrieves a booking by its ID
   * If a booking doesn't exist, then the text response is returned
   * @param id - The booking ID to retrieve
   * @param statusCode - Expected HTTP status code (default 200); fails if response status doesn't match
   * @returns Booking object matching the booking schema
   * @throws If response status doesn't match expected statusCode or validation fails
   */
  async getBooking(id: number | string, statusCode: number = 200) {
    const res = await this.request.get(endpoints.bookingById(id));
    expect(res.status()).toBe(statusCode);
    
    if (!res.ok()) {
      const body = await this.parseResponse(res);
      return body;
    }
    
    const body = await res.json();
    return bookingSchema.parse(body);
  }

  /**
   * Updates an entire booking with new data (full update)
   * Requires valid authentication token. All booking fields must be provided
   * @param id - The booking ID to update
   * @param token - Authentication token obtained from createToken()
   * @param payload - Complete booking data with all fields (firstname, lastname, totalprice, etc.)
   * @returns Updated booking object
   * @throws If validation fails, API returns non-OK status, or authentication is invalid
   */
  async updateBooking(id: number | string, token: string, payload: unknown) {
    const parsedPayload = bookingSchema.parse(payload);

    const res = await this.request.patch(endpoints.bookingById(id), {
      data: parsedPayload,
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    return bookingSchema.parse(body);
  }

  /**
   * Partially updates a booking with only specified fields
   * Requires valid authentication token. Only provided fields are updated; others remain unchanged
   * Since the payload contains partial information, the Zod schema parse is skipped for the request
   * @param id - The booking ID to update
   * @param token - Authentication token obtained from createToken()
   * @param payload - Partial booking data with only fields to be updated (e.g., {firstname: 'NewName'})
   * @returns Updated booking object with merged changes
   * @throws If API returns non-OK status or authentication is invalid
   */
  async partialUpdate(id: number | string, token: string, payload: unknown) {
    const res = await this.request.patch(endpoints.bookingById(id), {
      data: payload,
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    return bookingSchema.parse(body);
  }

  /**
   * Deletes a booking by its ID
   * Requires valid authentication token
   * @param id - The booking ID to delete
   * @param token - Authentication token obtained from createToken()
   * @throws If API returns status other than 201 or authentication is invalid
   * Note: API returns HTTP 201 (Created) for successful deletion, not 204 (No Content)
   */
  async deleteBooking(id: number | string, token: string) {
    const res = await this.request.delete(endpoints.bookingById(id), {
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(res.status()).toBe(201);
    const body = await this.parseResponse(res);
    return body;
  }
}
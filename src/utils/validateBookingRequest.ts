/**
 * Utility functions for validating booking data
 */
import { expect } from '@playwright/test';
import { Booking } from '../schemas/booking.schema';

/**
 * Validates that a booking response matches the original request details
 * Compares all booking fields to ensure data integrity across API operations
 * @param response - The booking data returned from the API
 * @param request - The booking data that was sent in the request
 * @throws If any field in the response doesn't match the request
 */
export function validateBookingMatchesRequest(
  response: Booking,
  request: Booking
) {
  // Validate personal information
  expect(response.firstname).toBe(request.firstname);
  expect(response.lastname).toBe(request.lastname);
  
  // Validate booking financial details
  expect(response.totalprice).toBe(request.totalprice);
  expect(response.depositpaid).toBe(request.depositpaid);

  // Validate booking dates
  expect(response.bookingdates.checkin).toBe(request.bookingdates.checkin);
  expect(response.bookingdates.checkout).toBe(request.bookingdates.checkout);

  // Validate optional additional needs if provided
  if (request.additionalneeds) {
    expect(response.additionalneeds).toBe(request.additionalneeds);
  }
}
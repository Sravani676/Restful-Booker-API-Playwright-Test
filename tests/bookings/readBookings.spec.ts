/**
 * Booking Read/Retrieval Tests
 * Tests the GET /booking/{id} endpoint
 * Validates ability to retrieve previously created bookings
 */
import { test, expect } from '../fixtures/apiFixtures';
import { validBookings } from '../../src/utils/testData';

/**
 * Validates that a booking can be retrieved by ID after creation
 * Test flow: Create booking -> Retrieve by ID -> Verify data matches
 */
test('should read an existing booking', async ({ apiClient }) => {
  // Create a new booking
  const created = await apiClient.createBooking(validBookings[0]);
  const bookingId = created.bookingid;

  // Retrieve the booking by its ID
  const booking = await apiClient.getBooking(bookingId);

  // Verify the retrieved booking has correct data
  expect(booking.firstname).toBe(validBookings[0].firstname);
});
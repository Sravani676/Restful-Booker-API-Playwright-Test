/**
 * Booking Deletion Tests
 * Tests the DELETE /booking/{id} endpoint
 * Validates ability to remove bookings with proper authentication
 */
import { test } from '../fixtures/apiFixtures';
import { validBookings } from '../../src/utils/testData';

/**
 * Validates that a booking can be deleted with a valid authentication token
 * Test flow:
 * 1. Create a booking
 * 2. Obtain authentication token (required for deletion)
 * 3. Delete the booking by ID
 * 4. Expects successful deletion (HTTP 201)
 */
test('should delete an existing booking', async ({ apiClient }) => {
  // Create initial booking
  const created = await apiClient.createBooking(validBookings[0]);
  const bookingId = created.bookingid;

  // Obtain authentication token (required for deletion)
  const token = await apiClient.createToken('admin', 'password123');

  // Delete the booking with authentication
  await apiClient.deleteBooking(bookingId, token);
});
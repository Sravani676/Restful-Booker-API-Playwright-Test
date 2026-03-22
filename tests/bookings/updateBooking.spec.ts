/**
 * Booking Update Tests
 * Tests the PATCH /booking/{id} endpoint
 * Validates ability to modify existing bookings with authentication
 */
import { test, expect } from '../fixtures/apiFixtures';
import { validBookings } from '../../src/utils/testData';

/**
 * Validates that a booking can be updated with a valid authentication token
 * Test flow:
 * 1. Create a booking
 * 2. Obtain authentication token
 * 3. Update the booking with new data
 * 4. Verify updated data is reflected in response
 */
test('should update an existing booking', async ({ apiClient }) => {
  // Create initial booking
  const created = await apiClient.createBooking(validBookings[0]);
  const bookingId = created.bookingid;

  // Obtain authentication token (required for updates)
  const token = await apiClient.createToken('admin', 'password123');

  // Prepare updated booking data
  const updatedPayload = {
    ...validBookings[0],
    firstname: 'UpdatedName'
  };

  // Send update request with authentication
  const updated = await apiClient.updateBooking(bookingId, token, updatedPayload);

  // Verify the firstname was updated
  expect(updated.firstname).toBe('UpdatedName');
});
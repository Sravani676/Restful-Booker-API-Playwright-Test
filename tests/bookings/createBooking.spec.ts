/**
 * Booking Creation Tests
 * Tests the POST /booking endpoint with various valid booking data
 * Validates successful creation and response structure
 */
import { test, expect } from '../fixtures/apiFixtures';
import { validBookings } from '../../src/utils/testData';
import { generateRandomBookingDetails } from '../../src/utils/testDataGenerator';
import { validateBookingMatchesRequest } from '../../src/utils/validateBookingRequest';

/**
 * Parametrized test suite that creates a booking for each valid test dataset
 * For each booking, verifies:
 * - A unique booking ID is generated (ID > 0)
 * - Response contains correct firstname and lastname
 */
test.describe('Create booking API', () => {
  for (const booking of validBookings) {
    test(`should create booking for ${booking.firstname} ${booking.lastname}`, async ({ apiClient }) => {
      // Create booking with provided details
      const response = await apiClient.createBooking(booking);

      // Verify booking ID is valid (greater than 0)
      expect(response.bookingid).toBeGreaterThan(0);
      // Verify response contains matching firstname and lastname
      expect(response.booking.firstname).toBe(booking.firstname);
      expect(response.booking.lastname).toBe(booking.lastname);
    });
  }
});


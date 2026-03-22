/**
 * Booking Creation Tests
 * Tests the POST /booking endpoint with various valid booking data
 * Validates successful creation and response structure
 */
import { test, expect } from "../fixtures/apiFixtures";
import { validBookings } from "../../src/utils/testData";
import { validateBookingMatchesRequest } from "../../src/utils/validateBookingRequest";

/**
 * Parametrized test suite that creates a booking for each valid test dataset
 * For each booking, verifies:
 * - A unique booking ID is generated (ID > 0)
 * - Response contains correct firstname and lastname
 */
test.describe("Create booking API", () => {
  let response: any;
  let token: any;

  for (const booking of validBookings) {
    test(`should create booking, get booking details, update booking and delete booking for ${booking.firstname} ${booking.lastname}`, async ({
      apiClient,
    }) => {
      // create Token for CRUD operations
      token = await apiClient.createToken(
        process.env.USER!,
        process.env.PASSWORD!,
      );

      await test.step(`Create a Booking for ${booking.firstname} ${booking.lastname}`, async () => {
        //Create booking with provided details
        response = await apiClient.createBooking(booking);

        // Verify booking ID is valid (greater than 0)
        expect(response.bookingid).toBeGreaterThan(0);

        // Verify response contains matching firstname and lastname
        expect(response.booking.firstname).toBe(booking.firstname);
        expect(response.booking.lastname).toBe(booking.lastname);

        // Validate response contains all submitted booking details
        validateBookingMatchesRequest(booking, response.booking);
      });

      await test.step(`Get the booking details by ID of the previously created booking for ${booking.firstname} ${booking.lastname} `, async () => {
        // Retrieve the booking by its ID
        const readBooking = await apiClient.getBooking(response.bookingid);

        // Verify the retrieved booking has correct data
        expect(readBooking.firstname).toBe(booking.firstname);

      });

      await test.step(`Update the booking details of the previously created booking for ${booking.firstname} ${booking.lastname} `, async () => {
        // Prepare updated booking data
        const updatedPayload = {
          ...booking,
          firstname: "UpdatedName",
        };

        // Send update request with authentication
        const updated = await apiClient.updateBooking(
          response.bookingid,
          token,
          updatedPayload,
        );

        // Verify the firstname was updated
        expect(updated.firstname).toBe("UpdatedName");
      });

      await test.step(`Delete the booking for ${booking.firstname} ${booking.lastname} `, async () => {
        // Delete the booking with authentication
        await apiClient.deleteBooking(response.bookingid, token);
      });
    });
  }
});

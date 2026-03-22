/**
 * End-to-End CRUD Operations Test
 * Comprehensive test suite validating the complete lifecycle of a booking:
 * Create -> Read -> Update -> Partial Update -> Delete
 * Demonstrates all core API operations in a single test flow using test steps
 */
import { test, expect } from "../fixtures/apiFixtures";
import { validateBookingMatchesRequest } from "../../src/utils/validateBookingRequest";
import { generateRandomBookingDetails } from "../../src/utils/testDataGenerator";
import { faker } from "@faker-js/faker";

/**
 * Full lifecycle test for booking management
 * Each operation is organized as a separate test step for clarity and reporting
 * Uses random data generation to ensure robust testing with varied inputs
 */
test(`Create, read, update and delete booking operations`, async ({
  apiClient,
}) => {
  // Generate random booking details for CREATE and UPDATE operations
  const bookingDetails = generateRandomBookingDetails();
  const updateDetails = generateRandomBookingDetails();
  let response: any
  let token: string
  let bookingID: number

  // Step 1: Create a new booking
  await test.step("Create a Booking", async () => {
    response = await apiClient.createBooking(bookingDetails);

    // Verify booking creation success by checking bookingId is greater than 0
    expect(response.bookingid).toBeGreaterThan(0);

    // Save BookingID for use in subsequent operations
    bookingID = response.bookingid

    // Validate response contains all submitted booking details
    validateBookingMatchesRequest(bookingDetails, response.booking);
  });

  // Step 2: Retrieve the created booking by ID and verify data integrity
  await test.step('Get Booking details by ID', async() => {
    response = await apiClient.getBooking(bookingID)

    // Validate retrieved booking matches the original creation request
    validateBookingMatchesRequest(bookingDetails, response)
  });

  // Step 3: Authenticate and perform a full booking update
  await test.step('Update booking by Booking ID', async() => {
    // Obtain authentication token from environment credentials
    token = await apiClient.createToken(process.env.USER!, process.env.PASSWORD!)
    
    // Update booking with new details
    response = await apiClient.updateBooking(bookingID, token, updateDetails)

    // Verify all updated fields are reflected in response
    validateBookingMatchesRequest(updateDetails, response)
  });

  // Step 4: Retrieve booking again and confirm updates were persisted
  await test.step('Get Booking details by ID after Update details', async() => {
    response = await apiClient.getBooking(bookingID)

    // Validate retrieved booking now contains the updated details
    validateBookingMatchesRequest(updateDetails, response)
  });

  // Step 5: Perform partial update (only name fields) and verify unchanged fields persist
  await test.step('Partial Update booking by Booking ID', async() => {
    // Generate random new name fields for partial update
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    const partialUpdateDetails = { firstname: firstName, lastname: lastName}

    // Update only the name fields, leaving other fields unchanged
    response = await apiClient.partialUpdate(bookingID, token, partialUpdateDetails)

    // Verify updated name fields
    expect(response.firstname).toEqual(firstName)
    expect(response.lastname).toEqual(lastName)

    // Verify unchanged fields (price, deposit, additional needs) remain from previous update
    expect(response.totalprice).toEqual(updateDetails.totalprice)
    expect(response.depositpaid).toEqual(updateDetails.depositpaid)
    expect(response.additionalneeds).toEqual(updateDetails.additionalneeds)
  });

  // Step 6: Delete the booking using authentication token
  await test.step('Delete the previously created booking', async() => {
    await apiClient.deleteBooking(bookingID, token)
  });

  // Step 7: Verify deletion was successful by confirming 404 response on retrieval
  await test.step('Verify the deleted Booking is not returned for Get Booking by ID', async() => {

    // Attempt to retrieve deleted booking; should return 404 Not Found
    await apiClient.getBooking(bookingID, 404)
  })


});

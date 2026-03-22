/**
 * Test data generation utilities
 * Generates random but realistic booking data for testing
 * Uses Faker.js to create varied test scenarios
 */
import {faker} from '@faker-js/faker'
import bookingPayload from './booking.json'

/**
 * Generates a random booking object with realistic data
 * Each generated booking has unique values to test various scenarios
 * @returns A booking object with randomly generated details
 */
export function generateRandomBookingDetails() {
    // Start with template booking data
    const bookingRequest = structuredClone(bookingPayload)

    // Generate random personal information
    bookingRequest.firstname = faker.person.firstName()
    bookingRequest.lastname = faker.person.lastName()
    
    // Generate random check-in and check-out dates (check-out is always after check-in)
    bookingRequest.bookingdates.checkin = faker.date.anytime().toISOString().split('T')[0]
    bookingRequest.bookingdates.checkout = faker.date.future().toISOString().split('T')[0]
    
    // Generate random payment details
    bookingRequest.depositpaid = faker.datatype.boolean()
    bookingRequest.totalprice = faker.number.int({min:100, max:1000})

    // Select random additional needs from predefined list
    const needsList = ['Laundry', 'Breakfast', 'Early Checkin', 'Late Checkout', 'Toiletry Bag', '']
    bookingRequest.additionalneeds = faker.helpers.arrayElement(needsList)
    
    return bookingRequest
}

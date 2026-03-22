/**
 * Test data containing valid booking examples
 * Used in parametrized tests to validate API behavior with various booking scenarios
 */
export const validBookings = [
  {
    firstname: 'John',
    lastname: 'Doe',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2027-01-01',
      checkout: '2027-01-05'
    },
    additionalneeds: 'Breakfast'
  },
  {
    firstname: 'Jane',
    lastname: 'Smith',
    totalprice: 250,
    depositpaid: false,
    bookingdates: {
      checkin: '2028-02-10',
      checkout: '2028-02-15'
    },
    additionalneeds: 'Late checkout'
  },
  {
    firstname: 'Amy',
    lastname: 'Montillo',
    totalprice: 1000,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-02-10',
      checkout: '2026-02-15'
    },
    additionalneeds: 'Laundry'
  },
  {
    firstname: 'Sarah',
    lastname: 'Jones',
    totalprice: 500,
    depositpaid: true,
    bookingdates: {
      checkin: '2027-12-10',
      checkout: '2027-12-15'
    },
    additionalneeds: 'Early checkin'
  }
];
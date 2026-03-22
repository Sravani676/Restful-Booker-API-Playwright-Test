/**
 * API Endpoint definitions for Restful Booker
 * All paths are relative to the base URL configured in playwright.config.ts
 */
export const endpoints = {
  /** POST /auth - Create authentication token with username and password */
  createToken: '/auth',
  
  /** POST /booking - Create a new booking */
  booking: '/booking',
  
  /** GET /booking/{id}, PATCH /booking/{id}, DELETE /booking/{id} - Booking operations by ID */
  bookingById: (id: number | string) => `/booking/${id}`
};

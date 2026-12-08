
import { test, expect } from '@playwright/test';
import { APIHelper } from '../utils/APIHelper';

test('Create booking and retrieve booking ID using query parameters', async ({ request }) => {

  const baseURL = 'https://restful-booker.herokuapp.com';

  // TASK 1: Generate dynamic test data
  const bookingData = APIHelper.generateBookingData();

  console.log('Generated Booking Data:', bookingData);

  // TASK 2: Create booking using POST request
  const postResponse = await request.post(`${baseURL}/booking`, {
    data: bookingData
  });

  expect(postResponse.status()).toBe(200);
  expect(postResponse.statusText()).toBe('OK');

  const contentType = postResponse.headers()['content-type'];
  expect(contentType).toContain('application/json');

  const postResponseBody = await postResponse.json();

  const bookingId = postResponseBody.bookingid;
  const createdBooking = postResponseBody.booking;

  expect(bookingId).toBeTruthy();
  expect(createdBooking.firstname).toBe(bookingData.firstname);
  expect(createdBooking.lastname).toBe(bookingData.lastname);
  expect(createdBooking.bookingdates.checkin).toBe(
    bookingData.bookingdates.checkin
  );
  expect(createdBooking.bookingdates.checkout).toBe(
    bookingData.bookingdates.checkout
  );

  console.log('POST Response:', postResponseBody);
  console.log('Generated Booking ID:', bookingId);

  // TASK 3: Retrieve booking IDs using GET query parameters
  const getResponse = await request.get(`${baseURL}/booking`, {
    params: {
      firstname: bookingData.firstname,
      lastname: bookingData.lastname
    }
  });

  expect(getResponse.status()).toBe(200);
  expect(getResponse.statusText()).toBe('OK');

  const retrievedBookings = await getResponse.json();

  expect(Array.isArray(retrievedBookings)).toBe(true);

  const retrievedBookingIds = retrievedBookings.map(
    (booking: { bookingid: number }) => booking.bookingid
  );

  console.log('Retrieved Booking IDs:', retrievedBookingIds);

  // TASK 4: Validate retrieved booking ID
  expect(retrievedBookingIds).toContain(bookingId);

  console.log('Booking ID successfully matched!');
});

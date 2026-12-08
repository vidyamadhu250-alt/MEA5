
const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('API Request Chaining - Create, Read and Delete Booking', async ({ request }) => {

  const baseURL = 'https://restful-booker.herokuapp.com';

  // TASK 1: CREATE BOOKING
  const bookingResponse = await request.post(`${baseURL}/booking`, {
    data: {
      firstname: 'script',
      lastname: 'Execute',
      totalprice: 1200,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-01-10',
        checkout: '2026-01-15'
      },
      additionalneeds: 'Breakfast'
    }
  });

  expect(bookingResponse.status()).toBe(200);

  const bookingData = await bookingResponse.json();

  // Extract dynamically generated booking ID
  const bookingId = bookingData.bookingid;

  console.log('Generated Booking ID:', bookingId);

  expect(bookingId).toBeTruthy();

  // TASK 2: RETRIEVE BOOKING DETAILS
  const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);

  expect(getResponse.status()).toBe(200);

  const retrievedBooking = await getResponse.json();

  expect(retrievedBooking.firstname).toBe('script');
  expect(retrievedBooking.lastname).toBe('Execute');
  expect(retrievedBooking.totalprice).toBe(1200);
  expect(retrievedBooking.bookingdates.checkin).toBe('2026-01-10');

  console.log('Booking details retrieved successfully');

  // TASK 3: GENERATE AUTHENTICATION TOKEN
  const authResponse = await request.post(`${baseURL}/auth`, {
    data: {
      username: process.env.API_USERNAME,
      password: process.env.API_PASSWORD
    }
  });

  expect(authResponse.status()).toBe(200);

  const authData = await authResponse.json();

  // Extract authentication token
  const token = authData.token;

  expect(token).toBeTruthy();

  console.log('Authentication token generated successfully');

  // TASK 4: DELETE BOOKING
  const deleteResponse = await request.delete(
    `${baseURL}/booking/${bookingId}`,
    {
      headers: {
        Cookie: `token=${token}`
      }
    }
  );

  expect(deleteResponse.status()).toBe(201);

  console.log('Booking deleted successfully');

  // TASK 5: VERIFY BOOKING DELETION
  const verifyDeleteResponse = await request.get(
    `${baseURL}/booking/${bookingId}`
  );

  expect(verifyDeleteResponse.status()).toBe(404);

  console.log('Booking deletion verified successfully');

});

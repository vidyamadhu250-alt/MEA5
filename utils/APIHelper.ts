
import { faker } from '@faker-js/faker';

export class APIHelper {

  static generateBookingData() {
    const checkin = '2026-12-10';
    const checkout = '2026-12-15';

    return {
      firstname: faker.person.firstName(),
      lastname: faker.person.lastName(),
      totalprice: faker.number.int({ min: 1000, max: 10000 }),
      depositpaid: true,
      bookingdates: {
        checkin,
        checkout
      },
      additionalneeds: 'Breakfast'
    };
  }

}

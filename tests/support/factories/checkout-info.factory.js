import { faker } from '@faker-js/faker';

export function createCheckoutInfo(overrides = {}) {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides
  };
}

export function getSauceDemoUser(kind = 'standard') {
  const users = {
    standard: { username: 'standard_user', password: 'secret_sauce' },
    lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
    performance: { username: 'performance_glitch_user', password: 'secret_sauce' }
  };

  return users[kind];
}
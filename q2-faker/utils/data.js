import { faker } from '@faker-js/faker';

export function createStudentData() {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  return {
    firstName,
    lastName,
    email: faker.internet.email({ firstName, lastName, provider: 'example.test' }).toLowerCase(),
    mobile: `9${faker.string.numeric(9)}`,
    dateOfBirth: '15 Jan 2000',
    gender: 'Male',
    hobbies: ['Sports', 'Reading'],
    subject: 'Maths',
    currentAddress: faker.location.streetAddress(),
    state: 'NCR',
    city: 'Delhi'
  };
}

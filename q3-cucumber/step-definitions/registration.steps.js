import { Given, When, Then } from '@cucumber/cucumber';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { readTestData } from '../utils/excel.js';
import { uniqueEmail } from '../utils/user.js';

Given('I have registration data from Excel row {int}', function (row) {
  this.data = readTestData(row);
  this.data.email = uniqueEmail(this.data.email);
  this.data.confirmPassword = this.data.password;
  this.registeredEmail = this.data.email;
  this.registeredPassword = this.data.password;
});

Given('I navigate to the Demo Web Shop registration page', async function () {
  this.registrationPage = new RegistrationPage(this.page);
  await this.registrationPage.open();
});

When('I select the male gender', async function () { await this.page.locator('#gender-male').check(); });
When('I enter the Excel registration details', async function () {
  await this.registrationPage.register(this.data);
});
When('I submit the registration form', async function () {
  await this.page.getByRole('button', { name: /register/i }).click();
});
Then('the registration success message should be displayed', async function () {
  await this.registrationPage.verifySuccess();
});

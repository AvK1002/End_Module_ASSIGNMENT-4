import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage.js';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { readTestData } from '../utils/excel.js';
import { uniqueEmail } from '../utils/user.js';

async function ensureRegistered(world) {
  if (world.registeredEmail) return;
  const data = readTestData(1);
  data.email = uniqueEmail(data.email);
  data.confirmPassword = data.password;
  const registration = new RegistrationPage(world.page);
  await registration.open();
  await registration.register(data);
  await registration.verifySuccess();

  const logoutLink = world.page.getByRole('link', { name: 'Log out', exact: true });
  if (await logoutLink.isVisible()) {
    await logoutLink.click();
  }

  world.registeredEmail = data.email;
  world.registeredPassword = data.password;
}

Given('I have valid registered credentials from Excel', async function () {
  await ensureRegistered(this);
});

Given('I navigate to the Demo Web Shop login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.open();
});

When('I enter the registered email and password', async function () {
  await this.loginPage.login(this.registeredEmail, this.registeredPassword);
});

When('I click the Login button', async function () {
  const loginBtn = this.page.getByRole('button', { name: /log in/i });
  if (await loginBtn.isVisible()) {
    await loginBtn.click();
  }
});

Then('the user should be logged in successfully', async function () {
  await this.loginPage.verifyLoggedIn(this.registeredEmail);
});

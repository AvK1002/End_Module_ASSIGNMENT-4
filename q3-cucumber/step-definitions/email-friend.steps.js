import { Given, When, Then } from '@cucumber/cucumber';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { EmailFriendPage } from '../pages/EmailFriendPage.js';
import { readTestData } from '../utils/excel.js';
import { uniqueEmail } from '../utils/user.js';

Given('I am logged in for Email a Friend', async function () {
  const data = readTestData(1);
  data.email = uniqueEmail(data.email); data.confirmPassword = data.password;
  const reg = new RegistrationPage(this.page);
  await reg.open(); await reg.register(data);
  this.registeredEmail = data.email; this.registeredPassword = data.password;
  const login = new LoginPage(this.page);
  await login.open(); await login.login(this.registeredEmail, this.registeredPassword);
  this.emailFriendPage = new EmailFriendPage(this.page);
});

When('I open a book for Email a Friend', async function () {
  await this.emailFriendPage.openBooks();
  this.selectedProduct = 'Computing and Internet';
  await this.emailFriendPage.selectBook(this.selectedProduct);
});

When('I send the book to the friend using Excel data', async function () {
  const data = readTestData(1);
  await this.emailFriendPage.emailFriend(data.friendEmail, data.message);
});

Then('the Email a Friend confirmation should be displayed', async function () { await this.emailFriendPage.verifyConfirmation(); });

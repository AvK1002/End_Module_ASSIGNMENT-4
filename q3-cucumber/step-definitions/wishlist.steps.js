import { Given, When, Then } from '@cucumber/cucumber';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { WishlistPage } from '../pages/WishlistPage.js';
import { readTestData } from '../utils/excel.js';
import { uniqueEmail } from '../utils/user.js';

async function loginIfNeeded(world) {
  if (!world.registeredEmail) {
    const data = readTestData(1);
    data.email = uniqueEmail(data.email);
    data.confirmPassword = data.password;
    const reg = new RegistrationPage(world.page);
    await reg.open();
    await reg.register(data);
    await reg.verifySuccess();
    world.registeredEmail = data.email;
    world.registeredPassword = data.password;
  } else {
    const login = new LoginPage(world.page);
    await login.open();
    await login.login(world.registeredEmail, world.registeredPassword);
  }
}

Given('I am logged in with a valid Excel user', async function () {
  await loginIfNeeded(this);
});

When('I navigate to the Books category', async function () {
  this.wishlistPage = new WishlistPage(this.page);
  await this.wishlistPage.openBooks();
});

When('I select the book {string}', async function (name) {
  this.selectedProduct = name;
  await this.wishlistPage.selectBook(name);
});

When('I add the book to the wishlist', async function () {
  await this.wishlistPage.addToWishlist();
});

When('I navigate to the Wishlist page', async function () {
  await this.wishlistPage.openWishlist();
});

Then('the selected book should be displayed in the wishlist', async function () {
  await this.wishlistPage.verifyProduct(this.selectedProduct);
});


import { test, expect } from '@playwright/test';
import fs from 'node:fs';

import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

const user = JSON.parse(
  fs.readFileSync(
    new URL('../test-data/guest-user.json', import.meta.url)
  )
);

const product = 'Skinsheen Bronzer Stick';

// Q1 - E-commerce guest checkout end-to-end
test('Q1 - E-commerce guest checkout end-to-end', async ({ page }) => {

  const home = new HomePage(page);
  const productPage = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // 1. Open homepage
  await home.goto();
  await home.verifyHomePage();

  // 2. Search product
  await home.search('Skinsheen');

  await expect(page).toHaveURL(
    /product\/search|product\/product|search/i
  );

  // 3. Open product
  await home.openProduct(product);

  const productPrice = await productPage.verifyProduct(product);

  expect(productPrice).toMatch(/\d/);

  // 4. Select options and add product
  await productPage.selectRequiredOptions();
  await productPage.setQuantity(1);
  await productPage.addProductToCart();

  // 5. Open cart
  await cart.goto();
  await cart.verifyProduct(product);

  // 6. Update quantity
  await cart.updateQuantity(2);

  const total = await cart.getTotal();

  expect(total).toMatch(/\d/);

  // 7. Checkout
  await cart.checkout();

  // 8. Select guest checkout
  await checkout.selectGuestCheckout();

  // 9. Fill billing details
  await checkout.fillBillingAddress(user);

  // 10. Continue checkout
  await checkout.continueThroughSteps();

  // 11. Accept terms
  await checkout.acceptTerms();

  // 12. Confirm order
  await checkout.confirmOrder();

  // 13. Verify successful order
  await checkout.verifyOrderConfirmation();

  // 14. Final assertions
  await expect(page.locator('body')).toContainText(
    /YOUR ORDER HAS BEEN PROCESSED!/i
  );

  await expect(page.locator('body')).toContainText(
    /Your order has been successfully processed!/i
  );

  console.log('Order successfully placed!');
});

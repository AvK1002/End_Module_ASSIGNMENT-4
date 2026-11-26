export class ProductPage {
  constructor(page) {
    this.page = page;
    this.name = page.locator('h1').first();
    this.price = page.locator('.productfilneprice, .productprice, .price').first();
    this.quantity = page.locator('input[name="quantity"], input#product_quantity, input[id*="quantity"]').first();
    this.addToCart = page.locator('a.cart');  
  }

  async verifyProduct(expectedName) {
    await this.name.waitFor();
    await this.page.getByText(expectedName, { exact: false }).first().waitFor();
    const priceText = await this.price.innerText();
    if (!priceText || !/\d/.test(priceText)) throw new Error('Product price was not displayed.');
    return priceText;
  }

  async setQuantity(quantity) {
    if (await this.quantity.count()) {
      await this.quantity.fill(String(quantity));
    }
  }

  async selectRequiredOptions() {
    const selects = this.page.locator('select:visible');
    const count = await selects.count();
    for (let i = 0; i < count; i++) {
      const options = selects.nth(i).locator('option');
      if (await options.count() > 1) await selects.nth(i).selectOption({ index: 1 });
    }
  }

  async addProductToCart() {
    await this.addToCart.waitFor({ state: 'visible' });
    await this.addToCart.click();

    await this.page.waitForLoadState('domcontentloaded').catch(() => {});

    await this.page.getByText(
        /added to your shopping cart|shopping cart/i
    ).first().waitFor({ state: 'visible', timeout: 10000 });
}
}

export class CartPage {
  constructor(page) {
    this.page = page;
    this.quantity = page.locator('input[name*="quantity"], input[id*="quantity"]').first();
    this.checkoutButton = page.getByRole('link', { name: /checkout/i }).last();
  }

  async goto() {
    await this.page.goto('https://automationteststore.com/index.php?rt=checkout/cart', { waitUntil: 'domcontentloaded' });
  }

  async verifyProduct(productName) {
    const product = this.page
        .locator('a:visible')
        .filter({ hasText: productName });

    await product.first().waitFor({ state: 'visible' });

    console.log(`Product found in cart: ${productName}`);
}

  async updateQuantity(quantity) {
    if (await this.quantity.count()) {
      await this.quantity.fill(String(quantity));
      const update = this.page.getByRole('button', { name: /update/i }).first();
      if (await update.count()) await update.click();
      else await this.quantity.press('Enter');
      await this.page.waitForLoadState('domcontentloaded').catch(() => {});
    }
  }

  
async getTotal() {
    const candidates = this.page.locator(
        '.total, .totals, tr:has-text("Total")'
    );

    const count = await candidates.count();

    for (let i = count - 1; i >= 0; i--) {
        const text = (await candidates.nth(i).innerText()).trim();

        if (/\d/.test(text)) {
            return text;
        }
    }

    throw new Error('Cart total was not found');
}


  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }
}

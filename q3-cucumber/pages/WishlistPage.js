export class WishlistPage {
  constructor(page) { this.page = page; }

  async openBooks() {
    await this.page.getByRole('link', { name: 'Books', exact: true }).first().click();
  }

  async selectBook(name) {
    await this.page.getByRole('link', { name, exact: true }).first().click();
  }

  async addToWishlist() {
    await this.page.locator('input[value="Add to wishlist"], #add-to-wishlist-button-22').first().click();
    await this.page.locator('.bar-notification.success').waitFor({ state: 'visible', timeout: 15000 });
    await this.page.locator('.header-links a.ico-wishlist').filter({ hasText: '(1)' }).waitFor({ timeout: 15000 });
  }

  async openWishlist() {
    await this.page.locator('.header-links a.ico-wishlist').click();
  }

  async verifyProduct(name) {
    await this.page.locator('.wishlist-content').getByText(name).first().waitFor({ state: 'visible', timeout: 30000 });
  }
}

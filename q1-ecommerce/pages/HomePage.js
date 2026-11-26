export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[name="filter_keyword"], input#filter_keyword, input[placeholder*="Search" i]').first();
    this.searchButton = page.locator('button[title="Search"], input[type="submit"][title="Search"], .button-in-search, .search-button').first();
  }

  async goto() {
    await this.page.goto('https://automationteststore.com/', { waitUntil: 'domcontentloaded' });
  }

  async verifyHomePage() {
    await this.page.getByText('Welcome to the Automation Test Store!', { exact: false }).waitFor();
  }

  async search(product) {
    await this.searchInput.fill(product);
    if (await this.searchButton.count()) await this.searchButton.click();
    else await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async openProduct(product) {
    await this.page.getByRole('link', { name: product, exact: true }).first().click();
  }
}

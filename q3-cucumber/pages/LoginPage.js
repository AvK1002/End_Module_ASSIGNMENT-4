export class LoginPage {
  constructor(page) { this.page = page; }
  async open() { await this.page.goto('https://demowebshop.tricentis.com/login', { waitUntil: 'domcontentloaded' }); }
  async login(email, password) {
    await this.page.locator('#Email').fill(email);
    await this.page.locator('#Password').fill(password);
    await this.page.getByRole('button', { name: /log in/i }).click();
  }
  async verifyLoggedIn(email) { await this.page.getByRole('link', { name: email, exact: true }).waitFor(); }
}

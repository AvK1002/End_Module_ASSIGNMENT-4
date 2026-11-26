export class RegistrationPage {
  constructor(page) { this.page = page; }

  async open() {
    await this.page.goto('https://demowebshop.tricentis.com/register', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
    await this.page.locator('#gender-male').waitFor({ state: 'visible', timeout: 30000 });
  }

  async register(data) {
    await this.page.locator('#gender-male').check();
    await this.page.locator('#FirstName').fill(String(data.firstName));
    await this.page.locator('#LastName').fill(String(data.lastName));
    await this.page.locator('#Email').fill(String(data.email));
    await this.page.locator('#Password').fill(String(data.password));
    await this.page.locator('#ConfirmPassword').fill(String(data.confirmPassword || data.password));
    await this.page.getByRole('button', { name: /register/i }).click();
    return data.email;
  }

  async verifySuccess() {
    await this.page.getByText(/your registration completed/i).waitFor({ timeout: 30000 });
  }
}

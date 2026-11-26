export class PracticeFormPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.mobile = page.locator('#userNumber');
    this.dob = page.locator('#dateOfBirthInput');
    this.subjects = page.locator('#subjectsInput');
    this.currentAddress = page.locator('#currentAddress');
    this.state = page.locator('#state');
    this.city = page.locator('#city');
    this.submit = page.locator('#submit');
  }

  async goto() {
    await this.page.goto('https://demoqa.com/automation-practice-form', { waitUntil: 'domcontentloaded' });
  }

  async fillPersonal(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.page.getByText(data.gender, { exact: true }).click();
    await this.mobile.fill(data.mobile);
  }

  async setDateOfBirth(date) {
    await this.dob.click();
    await this.dob.fill(date);
    await this.dob.press('Enter');
  }

  async addSubject(subject) {
  const subjectInput = this.page.locator('#subjectsInput');

  await subjectInput.fill(subject);

  const subjectOption = this.page.locator(
    '.subjects-auto-complete__option'
  ).filter({ hasText: subject });

  await subjectOption.waitFor({ state: 'visible' });
  await subjectOption.click();
}

  async selectHobbies(hobbies) {
    for (const hobby of hobbies) {
      await this.page.getByText(hobby, { exact: true }).click();
    }
  }

  async fillOtherDetails(data) {
    await this.currentAddress.fill(data.currentAddress);
    await this.state.click();
    await this.page.getByText(data.state, { exact: true }).click();
    await this.city.click();
    await this.page.getByText(data.city, { exact: true }).click();
  }

  async submitForm() {
    await this.submit.scrollIntoViewIfNeeded();
    await this.submit.click();
  }

  async verifySuccess() {
    await this.page.getByText('Thanks for submitting the form', { exact: true }).waitFor();
  }
}

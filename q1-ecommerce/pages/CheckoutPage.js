
export class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  // Select guest checkout
  async selectGuestCheckout() {
    const guest = this.page.getByText(/guest checkout/i).first();

    if (await guest.count() && await guest.isVisible()) {
      await guest.click();
    }

    const radio = this.page.locator(
      'input[type="radio"][value*="guest" i], input#guest_checkout, input[name*="guest" i]'
    ).first();

    if (await radio.count() && await radio.isVisible()) {
      await radio.check();
    }

    const continueBtn = this.page.getByRole('button', {
      name: /continue/i
    }).first();

    if (await continueBtn.count() && await continueBtn.isVisible()) {
      await continueBtn.click();
    }

    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  // Fill text fields
  async fillField(labelPatterns, value) {
    for (const pattern of labelPatterns) {

      const normalized = pattern.toLowerCase().replace(/\s/g, '');

      const locators = [
        this.page.getByRole('textbox', {
          name: pattern,
          exact: false
        }).first(),

        this.page.locator(
          `input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"])[name*="${normalized}" i]`
        ).first(),

        this.page.locator(
          `input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"])[id*="${normalized}" i]`
        ).first(),

        this.page.locator(
          `textarea[name*="${normalized}" i]`
        ).first()
      ];

      for (const locator of locators) {
        if (
          await locator.count() &&
          await locator.isVisible() &&
          await locator.isEditable()
        ) {
          await locator.fill(String(value));
          return true;
        }
      }
    }

    console.log(`Field not found or not editable: ${labelPatterns.join(', ')}`);
    return false;
  }

  // Select country
  async selectCountry(countryName) {
    const country = this.page.locator(
      'select[name*="country" i], select[id*="country" i]'
    ).first();

    if (await country.count() && await country.isVisible()) {
      await country.selectOption({ label: countryName });
    } else {
      throw new Error('Country dropdown not found');
    }
  }

  // Select Region / State
  async selectRegion(regionName) {
    const region = this.page.locator(
      'select[name*="zone" i], select[id*="zone" i]'
    ).first();

    if (await region.count() && await region.isVisible()) {
      await region.selectOption({ label: regionName });
    } else {
      throw new Error('Region / State dropdown not found');
    }
  }

  // Fill billing address
  async fillBillingAddress(data) {
    const map = [
      [['First Name', 'firstname', 'first_name'], data.firstName],
      [['Last Name', 'lastname', 'last_name'], data.lastName],
      [['Email', 'email'], data.email],
      [['Telephone', 'telephone', 'phone'], data.telephone],
      [['Address 1', 'address_1', 'address'], data.address],
      [['City', 'city'], data.city],
      [['Postcode', 'Postal Code', 'Zip', 'postcode'], data.postalCode]
    ];

    for (const [labels, value] of map) {
      const found = await this.fillField(labels, value);

      if (!found) {
        throw new Error(`Mandatory billing field missing: ${labels[0]}`);
      }
    }

    await this.selectCountry(data.country);
    await this.selectRegion(data.region);
  }

  // Continue through checkout steps
  async continueThroughSteps() {
    const button = this.page.getByRole('button', {
      name: /continue/i
    }).last();

    const submit = this.page.locator(
      'input[type="submit"][value*="continue" i]'
    ).last();

    if (await button.count() && await button.isVisible()) {
      await button.click();
    } else if (await submit.count() && await submit.isVisible()) {
      await submit.click();
    } else {
      console.log('Continue button not found.');
      console.log('Current URL:', this.page.url());

      console.log(
        (await this.page.locator('body').innerText()).slice(-3000)
      );

      throw new Error('Checkout Continue button not found');
    }

    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
  }

  // Accept terms and conditions
  async acceptTerms() {
    const checkboxes = this.page.locator(
      'input[type="checkbox"]:visible'
    );

    const count = await checkboxes.count();

    for (let i = 0; i < count; i++) {
      const checkbox = checkboxes.nth(i);

      const parentText = await checkbox
        .locator('xpath=..')
        .innerText()
        .catch(() => '');

      if (/terms|condition/i.test(parentText)) {
        if (!(await checkbox.isChecked())) {
          await checkbox.check();
        }
      }
    }
  }

  // Confirm order
  async confirmOrder() {
    console.log('Current checkout URL:', this.page.url());

    console.log(
      'Current checkout page:',
      (await this.page.locator('body').innerText()).slice(-4000)
    );

    const candidates = [
      this.page.getByRole('button', {
        name: /confirm order|place order|confirm/i
      }).last(),

      this.page.getByRole('link', {
        name: /confirm order|place order|confirm/i
      }).last(),

      this.page.locator(
        'input[type="submit"][value*="confirm" i], input[type="submit"][value*="place" i]'
      ).last()
    ];

    for (const candidate of candidates) {
      if (
        await candidate.count() &&
        await candidate.isVisible() &&
        await candidate.isEnabled()
      ) {
        await candidate.click();

        await this.page.waitForLoadState('domcontentloaded').catch(() => {});

        return;
      }
    }

    throw new Error(
      'Order confirmation control was not found. Inspect the current checkout step.'
    );
  }

  // Verify order confirmation
  async verifyOrderConfirmation() {
    await this.page.getByText(
      /your order has been processed/i
    ).first().waitFor({
      state: 'visible',
      timeout: 15000
    });
  }
}


import { test, expect } from '@playwright/test';
import { PracticeFormPage } from '../pages/PracticeFormPage.js';
import { createStudentData } from '../utils/data.js';

test('Q2 - DemoQA registration form with Faker data', async ({ page }) => {
  const data = createStudentData();

  console.log(
    'Generated Faker test data:',
    JSON.stringify(data, null, 2)
  );

  const form = new PracticeFormPage(page);

  // Open registration form
  await form.goto();

  await expect(page).toHaveURL(
    /demoqa\.com\/automation-practice-form/
  );

  // Fill personal information
  await form.fillPersonal(data);

  // Set date of birth
  await form.setDateOfBirth(data.dateOfBirth);

  // Add subject and verify selection
  await form.addSubject(data.subject);

  // Select hobbies
  await form.selectHobbies(data.hobbies);

  // Fill remaining details
  await form.fillOtherDetails(data);

  // Submit only after all fields are completed
  await form.submitForm();

  // Verify successful submission
  await form.verifySuccess();

  // Confirmation modal
  const confirmationModal = page.locator('.modal-content');

  await expect(confirmationModal).toBeVisible();

  // Validate student information
  await expect(confirmationModal).toContainText(
    `${data.firstName} ${data.lastName}`
  );

  await expect(confirmationModal).toContainText(data.email);
  await expect(confirmationModal).toContainText(data.mobile);
  await expect(confirmationModal).toContainText(data.subject);

  // Validate hobbies
  for (const hobby of data.hobbies) {
    await expect(confirmationModal).toContainText(hobby);
  }

  // Validate address and location
  await expect(confirmationModal).toContainText(data.currentAddress);
  await expect(confirmationModal).toContainText(data.state);
  await expect(confirmationModal).toContainText(data.city);

  console.log('Student registration submitted and verified successfully.');
});

# Playwright Test Automation Framework — Module End Assignment 4

End-to-end UI test automation suite built with **Playwright (JavaScript)**, **Page Object Model (POM)**, **Faker (`@faker-js/faker`)**, **Cucumber BDD**, and **Excel (`xlsx`)** data-driven testing.

---

## 📋 Assignment Coverage

| Module | Application Under Test | Key Techniques & Tools |
| :--- | :--- | :--- |
| **Q1: E-Commerce Flow** | [Automation Test Store](https://automationteststore.com) | Playwright, Page Object Model (POM), Guest Checkout, JSON Test Data |
| **Q2: Dynamic Form Submission** | [DemoQA Practice Form](https://demoqa.com) | Playwright, `@faker-js/faker` Dynamic Data Generation, POM |
| **Q3: Cucumber BDD Framework** | [Demo Web Shop](https://demowebshop.tricentis.com) | `@cucumber/cucumber`, Gherkin Features, Excel Data (`xlsx`), Tags, Parallel Execution, HTML Reports |

---

## 📁 Project Structure

```text
Module_End_Assignment4/
├── q1-ecommerce/                  # Q1: E-Commerce End-to-End Automation
│   ├── pages/                     # HomePage, ProductPage, CartPage, CheckoutPage
│   ├── test-data/                 # guest-user.json
│   └── tests/                     # ecommerce.spec.js
├── q2-faker/                      # Q2: Dynamic Form Automation with Faker
│   ├── pages/                     # PracticeFormPage.js
│   ├── utils/                     # data.js (Faker generator)
│   └── tests/                     # faker-practice-form.spec.js
├── q3-cucumber/                   # Q3: Cucumber BDD Framework
│   ├── features/                  # registration, login, wishlist, email-friend (.feature)
│   ├── step-definitions/          # Step implementations (.steps.js)
│   ├── pages/                     # RegistrationPage, LoginPage, WishlistPage, EmailFriendPage
│   ├── test-data/                 # test-data.xlsx
│   ├── support/                   # hooks.js, world.js
│   ├── utils/                     # excel.js, user.js
│   ├── artifacts/                 # HTML reports & test execution screenshots
│   └── cucumber.cjs               # Cucumber profiles & configuration
├── screenshots/                   # Terminal execution screenshots for Q1, Q2, and Q3
├── package.json                   # Project dependencies & scripts
├── playwright.config.js           # Global Playwright configuration
└── README.md                      # Setup & execution documentation
```

---

## ⚙️ Prerequisites & Setup

1. **Install Node.js** (v18 or higher recommended).
2. **Clone the repository** and navigate to the project root:
   ```bash
   git clone <your-github-repo-url>
   cd Module_End_Assignment4
   ```
3. **Install dependencies and Playwright browsers**:
   ```bash
   npm install
   npx playwright install
   ```

---

## 🚀 Test Execution Commands

### Q1 & Q2: Playwright Test Suites
Run from the root directory (`Module_End_Assignment4/`):

```bash
# Run Q1: E-Commerce Guest Checkout
npx playwright test q1-ecommerce/tests/ecommerce.spec.js

# Run Q2: DemoQA Form Submission with Faker
npx playwright test q2-faker/tests/faker-practice-form.spec.js

# Run both Playwright suites with HTML report
npx playwright test
```

### Q3: Cucumber BDD Suite
Navigate into the `q3-cucumber` directory:

```bash
cd q3-cucumber

# Run all scenarios sequentially & generate HTML report
npx cucumber-js --config cucumber.cjs

# Run individual scenarios by tag
npx cucumber-js --config cucumber.cjs --tags "@Registration"
npx cucumber-js --config cucumber.cjs --tags "@Login"
npx cucumber-js --config cucumber.cjs --tags "@Wishlist"
npx cucumber-js --config cucumber.cjs --tags "@EmailFriend"

# Run selected scenario groups using tag expressions
npx cucumber-js --config cucumber.cjs --tags "@Registration or @Login"

# Run scenarios in parallel
npx cucumber-js --config cucumber.cjs --profile parallel
```

---

## 🖥️ Terminal Execution Evidence

### Question 1: E-Commerce Automation (`q1-ecommerce`)

<img width="1252" height="877" alt="image" src="https://github.com/user-attachments/assets/f7c83e35-9d83-4ab5-9eaf-829c6e789fe8" />

### Question 2: Practice Form with Faker (`q2-faker`)

<img width="1277" height="912" alt="image" src="https://github.com/user-attachments/assets/8003be46-5f33-4159-a553-30847196d59c" />

### Question 3: Cucumber BDD Framework (`q3-cucumber`)


<img width="1217" height="825" alt="image" src="https://github.com/user-attachments/assets/70a17d12-20e5-4f8f-a4ae-0b43a4b6271a" />


---

## 📊 Reports & Artifacts

* **Playwright HTML Report**: `playwright-report/index.html` (view via `npx playwright show-report`)
* **Cucumber HTML Report**: `q3-cucumber/artifacts/reports/cucumber-report.html`
* **Browser Execution Screenshots**: Automatically captured in `q3-cucumber/artifacts/screenshots/` and `test-results/`

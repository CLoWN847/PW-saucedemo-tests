# Playwright Demo Project

Automated end-to-end tests for [saucedemo.com](https://www.saucedemo.com) built with [Playwright](https://playwright.dev/).

## Prerequisites

- [Node.js](https://nodejs.org/) v18+

## Installation

```bash
git clone https://github.com/CLoWN847/Playwright_demo_project.git
cd Playwright_demo_project
npm install
npx playwright install
```

## Running tests

Run all tests across all browsers:

```bash
npm test
```

Run by tag:

```bash
npm run smoke_tests       # critical smoke tests only
npm run regression_tests  # regression tests only
```

Run tests in a specific browser only:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=mobile-chrome
npx playwright test --project=mobile-safari
```

Run a specific test file:

```bash
npx playwright test tests/login.test.ts
```

## API tests

API tests use [reqres.in](https://reqres.in) as the system under test. A default API key is already included in the code. To use your own key:

```bash
REQRES_API_KEY=your_key npx playwright test tests/api.test.ts
```

## Test report

After running tests, open the HTML report:

```bash
npx playwright show-report
```

## Project structure

```
├── tests/           # Test files
├── pages/           # Page Object Models
├── fixtures/        # Custom fixtures and types
└── playwright.config.ts
```

## Browsers

Tests run on 5 configurations in parallel:

| Project        | Browser / Device     |
|----------------|----------------------|
| chromium       | Desktop Chrome       |
| firefox        | Desktop Firefox      |
| webkit         | Desktop Safari       |
| mobile-chrome  | Pixel 5 (Android)    |
| mobile-safari  | iPhone 13 (iOS)      |

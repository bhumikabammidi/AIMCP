# AIMCP Playwright Project

This project was initialized with Playwright for browser automation and end-to-end testing.

## Getting Started

- Run all tests:
  ```powershell
  npx playwright test
  ```
- Run tests in UI mode:
  ```powershell
  npx playwright test --ui
  ```
- Run tests for a specific browser:
  ```powershell
  npx playwright test --project=chromium
  ```
- Debug tests:
  ```powershell
  npx playwright test --debug
  ```

## Project Structure
- `tests/` - Example end-to-end tests
- `tests-examples/` - Demo Todo App tests
- `playwright.config.js` - Playwright configuration

For more information, visit [Playwright documentation](https://playwright.dev/docs/intro).

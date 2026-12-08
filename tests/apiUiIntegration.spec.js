const { test, expect } = require('@playwright/test');

test('Verify API data matches UI data', async ({ page, request }) => {
  // Step 1: Get fruit data from API
  const apiResponse = await request.get(
    'https://demo.playwright.dev/api-mocking/api/v1/fruits'
  );

  expect(apiResponse.status()).toBe(200);

  const apiFruits = await apiResponse.json();

  expect(Array.isArray(apiFruits)).toBeTruthy();
  expect(apiFruits.length).toBeGreaterThan(0);

  console.log('API fruits:', apiFruits);

  // Step 2: Open the application
  await page.goto('https://demo.playwright.dev/api-mocking/');

  // Step 3: Verify API fruit names are displayed in the UI
  for (const fruit of apiFruits) {
    await expect(page.getByText(fruit.name, { exact: true })).toBeVisible();
  }

  console.log('API and UI data match successfully');

  // Step 4: Capture screenshot
  await page.screenshot({
    path: 'test-results/api-ui-integration.png',
    fullPage: true
  });
});
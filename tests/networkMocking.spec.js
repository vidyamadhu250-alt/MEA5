
const { test, expect } = require('@playwright/test');

test('Verify network mocking with custom fruit data', async ({ page }) => {

  // Intercept the fruits API request
  await page.route('**/api/v1/fruits', async (route) => {

    const mockFruits = [
      { name: 'mockApple', id: 101 },
      { name: 'mockMango', id: 102 }
    ];

    // Return custom mock response
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFruits)
    });
  });

  // Open application
  await page.goto('https://demo.playwright.dev/api-mocking/');

  // Validate mock data
  await expect(page.getByText('mockApple')).toBeVisible();
  await expect(page.getByText('mockMango')).toBeVisible();

  // Capture screenshot
  await page.screenshot({
    path: 'test-results/network-mocking.png',
    fullPage: true
  });
await page.waitForTimeout(5000);
});

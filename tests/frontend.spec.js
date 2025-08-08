const { test, expect } = require('@playwright/test');

test.describe('Chatly Frontend Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3001');
  });

  test('Page loads with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Chatly/);
  });

  test('Start Chat button is visible and enabled', async ({ page }) => {
    const startBtn = await page.locator('#startBtn');
    await expect(startBtn).toBeVisible();
    await expect(startBtn).toBeEnabled();
  });

  test('Clicking Start Chat shows loading overlay', async ({ page }) => {
    await page.click('#startBtn');
    const loadingOverlay = await page.locator('#loadingOverlay');
    await expect(loadingOverlay).toBeVisible();
  });

  test('Message input is disabled initially', async ({ page }) => {
    const messageInput = await page.locator('#messageInput');
    await expect(messageInput).toBeDisabled();
  });
});

const { test, expect } = require('@playwright/test');

test.describe('Chatly Full Application Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3001');
  });

  test('Start, Next, Disconnect buttons functionality and chat flow', async ({ page }) => {
    const startBtn = page.locator('#startBtn');
    const nextBtn = page.locator('#nextBtn');
    const disconnectBtn = page.locator('#disconnectBtn');
    const loadingOverlay = page.locator('#loadingOverlay');
    const messageInput = page.locator('#messageInput');
    const sendBtn = page.locator('#sendBtn');
    const statusText = page.locator('#statusText');

    // Initially buttons state
    await expect(startBtn).toBeEnabled();
    await expect(nextBtn).toBeDisabled();
    await expect(disconnectBtn).toBeDisabled();
    await expect(messageInput).toBeDisabled();
    await expect(sendBtn).toBeDisabled();

    // Click Start Chat
    await startBtn.click();
    await expect(loadingOverlay).toBeVisible();
    await expect(statusText).toHaveText(/Waiting for stranger...|Connected to stranger/);

    // Wait for matched event (simulate by waiting for status change)
    await page.waitForFunction(() => {
      const status = document.getElementById('statusText').textContent;
      return status.includes('Connected to stranger');
    }, { timeout: 15000 });

    // After matched, buttons enabled
    await expect(nextBtn).toBeEnabled();
    await expect(disconnectBtn).toBeEnabled();
    await expect(messageInput).toBeEnabled();
    await expect(sendBtn).toBeEnabled();

    // Send a message
    await messageInput.fill('Hello from test');
    await sendBtn.click();

    // Check message appears in chat
    const sentMessage = page.locator('.message.sent', { hasText: 'Hello from test' });
    await expect(sentMessage).toBeVisible();

    // Click Next button
    await nextBtn.click();
    await expect(loadingOverlay).toBeVisible();
    await expect(statusText).toHaveText(/Finding next partner...|Waiting for stranger.../);

    // Click Disconnect button
    await disconnectBtn.click();
    await expect(statusText).toHaveText('Disconnected');
    await expect(messageInput).toBeDisabled();
    await expect(sendBtn).toBeDisabled();
    await expect(nextBtn).toBeDisabled();
    await expect(disconnectBtn).toBeDisabled();
  });

  test('WebRTC video elements presence', async ({ page }) => {
    const localVideo = page.locator('#localVideo');
    const remoteVideo = page.locator('#remoteVideo');

    await expect(localVideo).toBeVisible();
    await expect(remoteVideo).toBeVisible();
  });

  // Additional tests for backend API and WebSocket events can be added here
});

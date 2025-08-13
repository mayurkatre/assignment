import { test, expect } from '@playwright/test';
test('homepage has Featured Listings', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('text=Featured Listings')).toHaveCount(1);
});

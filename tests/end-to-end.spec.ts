import { test, expect } from '../fixtures/booking.fixture';

test('TC-01 end-to-end booking up to the confirmation screen', async ({ bookingPage: page }) => {
  await page.locator('#select-service').selectOption({ index: 1 });

  const provider = page.locator('#select-provider');
  const firstProvider = provider.locator('option:not([value=""])').first();
  await provider.selectOption((await firstProvider.getAttribute('value'))!);

  await page.locator('#button-next-1').click();

  await page.locator('.available-hour').first().click();
  await page.locator('#button-next-2').click();

  await page.locator('#first-name').fill('Test');
  await page.locator('#last-name').fill('Kullanici');
  await page.locator('#email').fill('test@example.com');
  await page.locator('#phone-number').fill('+38765000000');
  await page.locator('#button-next-3').click();

  await expect(page.locator('#wizard-frame-4')).toBeVisible();
});
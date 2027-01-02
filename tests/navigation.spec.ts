import { test, expect } from '../fixtures/booking.fixture';

test('TC-11 selections are kept after going back', async ({ bookingPage: page }) => {
  const service = page.locator('#select-service');
  const provider = page.locator('#select-provider');

  await service.selectOption({ index: 1 });
  const firstProvider = provider.locator('option:not([value=""])').first();
  await provider.selectOption((await firstProvider.getAttribute('value'))!);


  const serviceValue = await service.inputValue();
  const providerValue = await provider.inputValue();

 
  await page.locator('#button-next-1').click();
  await expect(page.locator('.available-hour').first()).toBeVisible();
  await page.locator('#button-back-2').click();


  await expect(service).toHaveValue(serviceValue);
  await expect(provider).toHaveValue(providerValue);
});
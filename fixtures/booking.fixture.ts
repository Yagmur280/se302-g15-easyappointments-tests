import { test as base, expect, type Page } from '@playwright/test';
import { DemoNoticeDialog } from '../components/DemoNoticeDialog';
import { BookingWizard } from '../pages/BookingWizard';

export const test = base.extend<{ bookingPage: Page; wizard: BookingWizard }>({
  bookingPage: async ({ page }, use) => {
   
    await page.route(/booking\/register/, (route) => route.abort());
    await page.goto('./?language=english');
    await new DemoNoticeDialog(page).dismissIfPresent();
    await expect(page.locator('#select-service')).toBeVisible();
    await use(page);
  },

  
  wizard: async ({ bookingPage }, use) => {
    await use(new BookingWizard(bookingPage));
  },
});

export { expect };
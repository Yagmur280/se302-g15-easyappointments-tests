import { test as base, expect, type Page } from '@playwright/test';
import { DemoNoticeDialog } from '../components/DemoNoticeDialog';
import { BookingWizard } from '../pages/BookingWizard';
import { CustomerStep } from '../pages/CustomerStep';
import { ReviewStep } from '../pages/ReviewStep';

type Fixtures = {
  bookingPage: Page;
  wizard: BookingWizard;
  customerStep: CustomerStep;
  reviewStep: ReviewStep;
};

export const test = base.extend<Fixtures>({
  bookingPage: async ({ page }, use) => {
    await page.route(/booking\/register/, (route) => route.abort());
    await page.goto('./?language=english');
    await new DemoNoticeDialog(page).dismissIfPresent();
    await expect(
      page
        .locator('#select-service')
        .or(page.getByRole('heading', { name: 'Appointment Date & Time' }))
        .filter({ visible: true }),
    ).toBeVisible();
    await use(page);
  },

  wizard: async ({ bookingPage }, use) => {
    await use(new BookingWizard(bookingPage));
  },

  customerStep: async ({ bookingPage }, use) => {
    await use(new CustomerStep(bookingPage));
  },

  reviewStep: async ({ bookingPage }, use) => {
    await use(new ReviewStep(bookingPage));
  },
});

export { expect };
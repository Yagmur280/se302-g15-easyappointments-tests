// Owner: Elif
import { expect, type Locator, type Page } from '@playwright/test';
import { toCalendarLabel } from '../utils/dates';

// Page object for the service step and the "Appointment Date & Time" step.
export class BookingWizard {
  readonly page: Page;
  readonly serviceSelect: Locator;
  readonly providerSelect: Locator;
  readonly dateTimeHeading: Locator;
  readonly bookingSummary: Locator;
  readonly monthSelect: Locator;
  readonly yearInput: Locator;
  readonly nextMonthButton: Locator;
  readonly selectedDay: Locator;
  readonly timezoneSelect: Locator;
  readonly slots: Locator;
  readonly selectedSlot: Locator;

  constructor(page: Page) {
    this.page = page;
    this.serviceSelect = page.locator('#select-service');
    this.providerSelect = page.locator('#select-provider');
    this.dateTimeHeading = page.getByRole('heading', { name: 'Appointment Date & Time' });
    this.bookingSummary = page.locator('.display-booking-selection');
    this.monthSelect = page.getByLabel('Month', { exact: true });
    this.yearInput = page.getByLabel('Year', { exact: true });
    this.nextMonthButton = page.locator('.flatpickr-next-month');
    this.selectedDay = page.locator('.flatpickr-day.selected');
    this.timezoneSelect = page.getByLabel('Timezone');
    this.slots = page.locator('#available-hours .available-hour');
    this.selectedSlot = page.locator('#available-hours .selected-hour');
  }

  // Brings the wizard to the date and time step and waits for the first slots.
  // The demo skips the service step when there is only one service and provider.
  async openDateTimeStep() {
    await expect(this.serviceSelect.or(this.dateTimeHeading).filter({ visible: true })).toBeVisible();

    if (await this.serviceSelect.isVisible()) {
      await this.serviceSelect.selectOption({ index: 1 });
      await this.providerSelect.selectOption({ index: 1 });
      await this.page.locator('#button-next-1').click();
    }

    await expect(this.dateTimeHeading).toBeVisible();
    await expect(this.slots.first()).toBeVisible();
  }

  // Finds one day in the calendar by its label, e.g. "January 14, 2027".
  day(date: Date): Locator {
    return this.page.getByLabel(toCalendarLabel(date), { exact: true });
  }

  // Tells whether the calendar currently shows the month of the given date.
  async isShowingMonthOf(date: Date): Promise<boolean> {
    const month = await this.monthSelect.inputValue();
    const year = await this.yearInput.inputValue();
    return Number(month) === date.getUTCMonth() && Number(year) === date.getUTCFullYear();
  }

  // Clicks the next month arrow until the month of the given date is shown.
  async goToMonthOf(date: Date) {
    while (!(await this.isShowingMonthOf(date))) {
      const slotsLoaded = this.waitForSlots();
      await this.nextMonthButton.click();
      await slotsLoaded;
    }
  }

  async selectDay(date: Date) {
    await this.goToMonthOf(date);
    const slotsLoaded = this.waitForSlots();
    await this.day(date).click();
    await slotsLoaded;
  }

  async selectTimezone(timezone: string) {
    const slotsLoaded = this.waitForSlots();
    await this.timezoneSelect.selectOption(timezone);
    await slotsLoaded;
  }

  // The site asks the server for new slots after every date or timezone change.
  private waitForSlots() {
    return this.page.waitForResponse((response) => response.url().includes('get_available_hours'));
  }
}
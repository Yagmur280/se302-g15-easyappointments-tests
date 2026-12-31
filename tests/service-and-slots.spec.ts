// Owner: Elif
import { test, expect } from '../fixtures/booking.fixture';
import { BOOKING_LIMIT_DAYS, TEST_TIMEZONE, addDays, addHoursToSlot, toCalendarLabel } from '../utils/dates';

test.use({ timezoneId: TEST_TIMEZONE });

test.describe('Service, date and time slots', () => {
  test.beforeEach(async ({ wizard }) => {
    await wizard.openDateTimeStep();
  });

  test('TC-02 header shows the chosen service and provider', { tag: '@smoke' }, async ({ wizard }) => {
    const service = await wizard.serviceSelect.locator('option:checked').innerText();
    const provider = await wizard.providerSelect.locator('option:checked').innerText();

    await expect(wizard.bookingSummary).toContainText(service.trim());
    await expect(wizard.bookingSummary).toContainText(provider.trim());
  });

  test('TC-03 choosing an available date shows its time slots', { tag: '@smoke' }, async ({ wizard }) => {
    const date = addDays(14);

    await wizard.selectDay(date);

    await expect(wizard.selectedDay).toHaveAttribute('aria-label', toCalendarLabel(date));
    await expect(wizard.slots.first()).toBeVisible();
    await expect(wizard.slots.first()).toHaveClass(/selected-hour/);
  });

  test('TC-04 choosing another time slot moves the selection', async ({ wizard }) => {
    await wizard.selectDay(addDays(14));

    await wizard.slots.nth(1).click();

    await expect(wizard.slots.nth(1)).toHaveClass(/selected-hour/);
    await expect(wizard.selectedSlot).toHaveCount(1);
  });

  test('TC-05 yesterday cannot be chosen', async ({ wizard }) => {
    const yesterday = addDays(-1);
    test.skip(!(await wizard.isShowingMonthOf(yesterday)), 'Yesterday is in the previous month, see the report');

    await expect(wizard.day(yesterday)).toHaveClass(/flatpickr-disabled/);
  });

  test('TC-06 the last allowed day (today + 90) can be booked', async ({ wizard }) => {
    const lastDay = addDays(BOOKING_LIMIT_DAYS);

    await wizard.selectDay(lastDay);

    await expect(wizard.selectedDay).toHaveAttribute('aria-label', toCalendarLabel(lastDay));
    await expect(wizard.slots.first()).toBeVisible();
  });

  test('TC-07 the day after the limit (today + 91) cannot be chosen', async ({ wizard }) => {
    await wizard.goToMonthOf(addDays(BOOKING_LIMIT_DAYS));

    await expect(wizard.day(addDays(BOOKING_LIMIT_DAYS + 1))).toHaveClass(/flatpickr-disabled/);
  });

  test('TC-09 changing the timezone converts the time slots', async ({ wizard }) => {
    await wizard.selectDay(addDays(14));
    const slotInUtc = await wizard.slots.first().innerText();

    await wizard.selectTimezone('Asia/Tokyo');

    // Tokyo is always 9 hours ahead of UTC.
    await expect(wizard.slots.first()).toHaveText(addHoursToSlot(slotInUtc, 9));
  });

  test('TC-10 choosing a new date replaces the old date and time', async ({ wizard }) => {
    const secondDate = addDays(15);
    await wizard.selectDay(addDays(14));
    await wizard.slots.nth(1).click();

    await wizard.selectDay(secondDate);

    await expect(wizard.selectedDay).toHaveCount(1);
    await expect(wizard.selectedDay).toHaveAttribute('aria-label', toCalendarLabel(secondDate));
    await expect(wizard.selectedSlot).toHaveCount(1);
    await expect(wizard.slots.first()).toHaveClass(/selected-hour/);
  });
});
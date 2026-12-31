// Owner: Elif
// Easy!Appointments lets a customer book at most 90 days ahead.
export const BOOKING_LIMIT_DAYS = 90;

// The tests run in UTC so "today" is the same on every computer and in CI.
export const TEST_TIMEZONE = 'UTC';

// Returns today's date plus the given number of days.
// addDays(1) is tomorrow, addDays(-1) is yesterday.
export function addDays(days: number): Date {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  return date;
}

// Writes a date the way the calendar labels its days, e.g. "January 14, 2027".
export function toCalendarLabel(date: Date): string {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: TEST_TIMEZONE,
  });
}

// Adds hours to a slot text, e.g. addHoursToSlot("9:00 am", 9) is "6:00 pm".
export function addHoursToSlot(slot: string, hoursToAdd: number): string {
  const [time, period] = slot.split(' ');
  const [hourText, minutes] = time.split(':');

  let hour = Number(hourText) % 12;
  if (period === 'pm') {
    hour = hour + 12;
  }

  const newHour = (hour + hoursToAdd) % 24;
  const newPeriod = newHour >= 12 ? 'pm' : 'am';
  const displayHour = newHour % 12 === 0 ? 12 : newHour % 12;

  return `${displayHour}:${minutes} ${newPeriod}`;
}
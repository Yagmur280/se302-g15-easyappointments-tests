# Owner: Filiz
# Easy!Appointments Playwright Tests

Site under test: https://demo.easyappointments.org/

## Setup
npm ci

npx playwright install chromium

## Running the tests
npm test

## Rules
- Appointments are never confirmed.
- No fixed dates or times are used.
import {Locator, Page} from '@playwright/test';

export interface CustomerDetails {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  zipCode?: string;
  notes?: string; }

  export class CustomerStep{
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly zipCode: Locator;
  readonly notes: Locator; 

  constructor(page: Page) {
    this.firstName = page.getByRole('textbox', {name: 'First Name *' });
    this.lastName = page.getByRole('textbox', {name: 'Last Name *' });
    this.email = page.getByRole('textbox', {name: 'Email *' });
    this.phone = page.getByRole('textbox', {name: 'Phone Number *' });
    this.address = page.getByRole('textbox', {name: 'Address' });
    this.city = page.getByRole('textbox', {name: 'City' });
    this.zipCode = page.getByRole('textbox', {name: 'Zip Code' });
    this.notes = page.getByRole('textbox', {name: 'Notes' }); 
}

async fill(details:CustomerDetails): Promise<void> {
    if (details.firstName !== undefined) await this.firstName.fill(details.firstName);
    if (details.lastName !== undefined) await this.lastName.fill(details.lastName);
    if (details.email !== undefined) await this.email.fill(details.email);
    if (details.phone !== undefined) await this.phone.fill(details.phone);
    if (details.address !== undefined) await this.address.fill(details.address);
    if (details.city !== undefined) await this.city.fill(details.city);
    if (details.zipCode !== undefined) await this.zipCode.fill(details.zipCode);
    if (details.notes !== undefined) await this.notes.fill(details.notes);
  }
  }
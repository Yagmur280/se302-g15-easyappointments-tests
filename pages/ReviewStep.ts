import { Locator, Page} from '@playwright/test';

export class ReviewStep {
  readonly confirmButton: Locator;

  constructor(page: Page){
    this.confirmButton = page.getByRole('button', {name: 'Confirm',exact: true} ); }}

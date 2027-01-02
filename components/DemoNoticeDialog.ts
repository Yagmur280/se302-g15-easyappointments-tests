import type { Locator, Page } from '@playwright/test';

export class DemoNoticeDialog {
  private readonly dialog: Locator;

  constructor(page: Page) {
    this.dialog = page.locator('.modal.show, [role="dialog"]:visible').first();
  }

  /** Uyarı penceresi açılırsa kapatır; açılmazsa devam eder. */
  async dismissIfPresent(): Promise<void> {
    try {
      await this.dialog.waitFor({ state: 'visible', timeout: 5_000 });
    } catch {
      return;
    }
    await this.dialog.getByRole('button', { name: /close|ok|got it|dismiss|accept|continue/i }).last().click();
    await this.dialog.waitFor({ state: 'hidden' });
  }
}
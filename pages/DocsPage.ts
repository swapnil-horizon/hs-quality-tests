import { expect } from '@playwright/test';
import type { Page } from 'playwright';

export class DocsPage {
  constructor(private readonly page: Page) {}

  async expectInstallationHeading() {
    await expect(
      this.page.getByRole('heading', { name: 'Installation' })
    ).toBeVisible();
  }
}

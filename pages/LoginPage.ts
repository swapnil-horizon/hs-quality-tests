import { expect } from '@playwright/test';
import type { Page } from 'playwright';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(baseUrl: string) {
    await this.page.goto(baseUrl);
    await this.dismissSessionExpiredPopupIfPresent();
  }

  async enterCredentials(username: string, password: string) {
    const usernameInput = this.page.locator('input[type="text"]');
    const passwordInput = this.page.locator('input[type="password"]');

    //await usernameInput.waitFor({ state: 'visible', timeout: 10000 });
    await usernameInput.fill(username);

    await this.dismissSessionExpiredPopupIfPresent();

    await passwordInput.waitFor({ state: 'visible', timeout: 10000 });
    await passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.dismissSessionExpiredPopupIfPresent();
    await this.page.locator('button[type="submit"]').click();
    console.log('Login button clicked');
  }

  async expectHomePageVisible() {
    await expect(this.page.locator('button[type="submit"]')).not.toBeVisible();
    // await this.page.locator('button[type="button"]').nth(1).waitFor({ state: 'visible'});
    // await this.page.locator('button[type="button"]').nth(1).click();
    // await this.page.locator('button[type="submit"]').waitFor({ state: 'visible'});
    // await this.page.locator('button[type="submit"]').click();
    console.log('Home page visible');
    await this.page.waitForTimeout(10000); }

  private async dismissSessionExpiredPopupIfPresent() {
    const sessionExpiredText = this.page.getByText(/session expired/i);
    const isVisible = await sessionExpiredText.isVisible().catch(() => false);
    if (!isVisible) return;

    const closeCandidates = [
      this.page.getByRole('button', { name: /ok|close|dismiss|retry|continue/i }),
      this.page.locator('[aria-label*="close" i]'),
      this.page.locator('button:has-text("OK"), button:has-text("Close"), button:has-text("Dismiss")')
    ];

    for (const candidate of closeCandidates) {
      if (await candidate.first().isVisible().catch(() => false)) {
        await candidate.first().click();
        break;
      }
    }
  }
}

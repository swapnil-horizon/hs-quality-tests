import { Given, When, Then, After } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LaunchPage } from '../pages/LaunchPage';
import { CustomWorld } from '../../support/world';

let launchPage: LaunchPage;

Given(/^I launch the browser$/, async function (this: CustomWorld) {
  await this.launchBrowser();
  launchPage = new LaunchPage(this.page);
});


When('I navigate to {string}', async function (this: CustomWorld, url: string) {
  await launchPage.navigateTo(url);
});

Then('the page should be opened', async function () {
  const title = await launchPage.getTitle();
  expect(title.length).toBeGreaterThan(0);
});

After(async function (this: CustomWorld) {
  await this.closeBrowser();
});

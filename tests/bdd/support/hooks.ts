import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { closeBrowser, CustomWorld, initBrowser } from './world';

setDefaultTimeout(60 * 1000);

Before(async function (this: CustomWorld) {
  await initBrowser(this);
});

After(async function (this: CustomWorld) {
  await closeBrowser(this);
});

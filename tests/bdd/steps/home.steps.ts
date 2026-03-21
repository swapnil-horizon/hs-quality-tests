import { Given, Then, When } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';

function requireLoginPage(world: CustomWorld) {
  if (!world.loginPage) {
    throw new Error('LoginPage is not initialized.');
  }

  return world.loginPage;
}

Given('Application is on login page', async function (this: CustomWorld) {
  await requireLoginPage(this).goto(this.baseUrl);
});

Given('User enter valid Credentials', async function (this: CustomWorld) {
  await requireLoginPage(this).enterCredentials(this.appUsername, this.appPassword);
  console.log('User entered valid credentials');
});

When('I click the "Log in" button', async function (this: CustomWorld) {
  await requireLoginPage(this).clickLoginButton();
});

Then('I should see the home page', async function (this: CustomWorld) {
  await requireLoginPage(this).expectHomePageVisible();
});

import { setWorldConstructor, World } from '@cucumber/cucumber';
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright';
import { DocsPage } from '../../../pages/DocsPage';
import { HomePage } from '../../../pages/HomePage';
import { LoginPage } from '../../../pages/LoginPage';
import { getEnv } from '../../../utils/env';

export class CustomWorld extends World {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  homePage?: HomePage;
  docsPage?: DocsPage;
  loginPage?: LoginPage;
  baseUrl: string;
  appUsername: string;
  appPassword: string;

  constructor(options: IWorldOptions) {
    super(options);
    this.baseUrl = getEnv('BASE_URL', 'https://quality.horizonsolutions.ai/');
    this.appUsername = getEnv('APP_USERNAME', '');
    this.appPassword = getEnv('APP_PASSWORD', '');
  }
}

setWorldConstructor(CustomWorld);

export async function initBrowser(world: CustomWorld): Promise<void> {
  const headed = getEnv('HEADED', 'false').toLowerCase() === 'true';

  world.browser = await chromium.launch({ headless: !headed });
  world.context = await world.browser.newContext();
  world.page = await world.context.newPage();
  world.homePage = new HomePage(world.page);
  world.docsPage = new DocsPage(world.page);
  world.loginPage = new LoginPage(world.page);
}

export async function closeBrowser(world: CustomWorld): Promise<void> {
  await world.context?.close();
  await world.browser?.close();
}

type IWorldOptions = ConstructorParameters<typeof World>[0];

import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

setDefaultTimeout(60000);

Before(async function () {
  this.browser = await chromium.launch({
    headless: false,
    args: ['--disable-blink-features=AutomationControlled']
  });
  this.context = await this.browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  });
  this.page = await this.context.newPage();
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    fs.mkdirSync('artifacts/screenshots', { recursive: true });
    const name = scenario.pickle.name.replace(/[^a-z0-9]/gi, '_');
    await this.page.screenshot({ path: path.join('artifacts/screenshots', `${name}.png`), fullPage: true });
  }
  await this.browser?.close();
});

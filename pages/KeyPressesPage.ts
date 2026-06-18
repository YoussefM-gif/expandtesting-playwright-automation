import { Locator, Page } from '@playwright/test';

export class KeyPressesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly keyInput: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Key Presses page for Automation Testing Practice',
    });

    this.keyInput = page.locator('#target');
    this.result = page.locator('#result');
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/key-presses'
    );
  }

  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }


}
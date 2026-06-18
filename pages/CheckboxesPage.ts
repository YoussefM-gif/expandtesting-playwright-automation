import { Locator, Page } from '@playwright/test';

export class CheckboxesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly checkboxes: Locator;
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Sample Checkboxes page for practice test automation',
    });

    this.checkboxes = page.getByRole('checkbox');
    this.checkbox1 = this.checkboxes.nth(0);
    this.checkbox2 = this.checkboxes.nth(1);
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/checkboxes'
    );
  }
}
import { Locator, Page } from '@playwright/test';

export class InputsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly numberInput: Locator;
  readonly textInput: Locator;
  readonly passwordInput: Locator;
  readonly dateInput: Locator;
  readonly displayButton: Locator;
  readonly clearButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Web inputs page for Automation Testing Practice',
    });

    this.numberInput = page.locator('input[type="number"]');
    this.textInput = page.locator('input[type="text"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.dateInput = page.locator('input[type="date"]');

    this.displayButton = page.getByRole('button', {
      name: 'Display Inputs',
    });

    this.clearButton = page.getByRole('button', {
      name: 'Clear Inputs',
    });
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/inputs'
    );
  }

  async fillAllFields(data: {
    number: string;
    text: string;
    password: string;
    date: string;
  }): Promise<void> {
    await this.numberInput.fill(data.number);
    await this.textInput.fill(data.text);
    await this.passwordInput.fill(data.password);
    await this.dateInput.fill(data.date);
  }

  outputValue(value: string): Locator {
    return this.page.getByText(value, { exact: true });
  }
}
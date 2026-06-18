import { Locator, Page } from '@playwright/test';

export class ForgotPasswordPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly retrievePasswordButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Dummy Forgot Password form page for Automation Testing Practice',
    });

    this.emailInput = page.locator('input[type="email"]');

    this.retrievePasswordButton = page.getByRole('button', {
      name: 'Retrieve password',
    });
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/forgot-password'
    );
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async submit(): Promise<void> {
    await this.retrievePasswordButton.click();
  }

  async getEmailValidity() {
    return this.emailInput.evaluate(
      (element: HTMLInputElement) => ({
        valid: element.validity.valid,
        valueMissing: element.validity.valueMissing,
        typeMismatch: element.validity.typeMismatch,
      })
    );
  }
}
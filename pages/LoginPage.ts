import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly message: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
   this.message = page.getByRole('alert');
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/login'
    );
  }

  async login(
    username: string,
    password: string
  ): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

// NB: Ce fichier explique à Playwright comment utiliser la page Login.
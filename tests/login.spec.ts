import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../test-data/login-data';

test.describe('Login automation tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();

    await expect(
      page.getByRole('heading', {
        name: 'Test Login page for Automation Testing Practice',
      })
    ).toBeVisible();
  });

  test('Successful login with valid credentials', async ({ page }) => {
    await loginPage.login(
      loginData.validUsername,
      loginData.validPassword
    );

    await expect(page).toHaveURL(/\/secure/);

    await expect(loginPage.message).toContainText(
      'You logged into a secure area!'
    );

    await expect(loginPage.logoutButton).toBeVisible();

    await expect(
      page.getByText('Hi, practice!')
    ).toBeVisible();
  });

  test('Invalid username with valid password', async ({ page }) => {
    await loginPage.login(
      loginData.invalidUsername,
      loginData.validPassword
    );

    await expect(page).toHaveURL(/\/login/);

    await expect(loginPage.message).toBeVisible();
    await expect(loginPage.message).toContainText(/invalid/i);
  });

  test('Valid username with invalid password', async ({ page }) => {
    await loginPage.login(
      loginData.validUsername,
      loginData.invalidPassword
    );

    await expect(page).toHaveURL(/\/login/);

    await expect(loginPage.message).toContainText(
      'Your password is invalid!'
    );
  });

  test('Login with empty username and password', async ({ page }) => {
    await loginPage.loginButton.click();

    await expect(page).toHaveURL(/\/login/);

    await expect(loginPage.usernameInput).toHaveValue('');
    await expect(loginPage.passwordInput).toHaveValue('');

    await expect(loginPage.message).toContainText(
        'Your username is invalid!'
    );
  });
});
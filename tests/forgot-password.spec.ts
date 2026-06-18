import { test, expect } from '@playwright/test';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { emailData } from '../test-data/email-data';

test.describe('Forgot Password email validation tests', () => {
  let forgotPasswordPage: ForgotPasswordPage;

  test.beforeEach(async ({ page }) => {
    forgotPasswordPage = new ForgotPasswordPage(page);
    await forgotPasswordPage.open();

    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(
      forgotPasswordPage.retrievePasswordButton
    ).toBeVisible();
  });

  test('Accept a valid email address', async () => {
    await forgotPasswordPage.fillEmail(emailData.valid);

    await expect(forgotPasswordPage.emailInput).toHaveValue(
      emailData.valid
    );

    const validity = await forgotPasswordPage.getEmailValidity();

    expect(validity.valid).toBe(true);
    expect(validity.valueMissing).toBe(false);
    expect(validity.typeMismatch).toBe(false);
  });

  test('Reject an empty email field', async ({ page }) => {
    await forgotPasswordPage.fillEmail(emailData.empty);
    await forgotPasswordPage.submit();

    const validity = await forgotPasswordPage.getEmailValidity();

    expect(validity.valid).toBe(false);
    expect(validity.valueMissing).toBe(true);

    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('Reject an email without the @ character', async ({ page }) => {
    await forgotPasswordPage.fillEmail(emailData.missingAt);
    await forgotPasswordPage.submit();

    const validity = await forgotPasswordPage.getEmailValidity();

    expect(validity.valid).toBe(false);
    expect(validity.typeMismatch).toBe(true);

    await expect(page).toHaveURL(/\/forgot-password/);
  });

  test('Reject an email without a local part', async ({ page }) => {
    await forgotPasswordPage.fillEmail(
      emailData.missingLocalPart
    );

    await forgotPasswordPage.submit();

    const validity = await forgotPasswordPage.getEmailValidity();

    expect(validity.valid).toBe(false);
    expect(validity.typeMismatch).toBe(true);

    await expect(page).toHaveURL(/\/forgot-password/);
  });
});
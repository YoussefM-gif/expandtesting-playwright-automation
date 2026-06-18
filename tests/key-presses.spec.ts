import { test, expect } from '@playwright/test';
import { KeyPressesPage } from '../pages/KeyPressesPage';

const requiredKeys = [
  { key: 'Escape', expected: 'ESCAPE' },
  { key: 'Control', expected: 'CONTROL' },
  { key: 'Enter', expected: 'ENTER' },
  { key: 'Backspace', expected: 'BACK_SPACE' },
] as const;

test.describe('Key Presses automation tests', () => {
  let keyPressesPage: KeyPressesPage;

  test.beforeEach(async ({ page }) => {
    keyPressesPage = new KeyPressesPage(page);
    await keyPressesPage.open();

    await expect(keyPressesPage.heading).toBeVisible();
    await expect(keyPressesPage.keyInput).toBeVisible();
  });

  for (const scenario of requiredKeys) {
    test(`Display ${scenario.expected} after pressing ${scenario.key}`, async () => {
      await keyPressesPage.pressKey(scenario.key);

      await expect(keyPressesPage.result).toContainText(
       `You entered: ${scenario.expected}`
      );
    });
  }
});
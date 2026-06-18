import { test, expect } from '@playwright/test';
import { InputsPage } from '../pages/InputsPage';
import { inputsData } from '../test-data/inputs-data';

test.describe('Inputs automation tests', () => {
  let inputsPage: InputsPage;

  test.beforeEach(async ({ page }) => {
    inputsPage = new InputsPage(page);
    await inputsPage.open();

    await expect(inputsPage.heading).toBeVisible();
  });

  test('Fill all fields with different data types', async () => {
    await inputsPage.fillAllFields(inputsData);

    await expect(inputsPage.numberInput).toHaveValue(
      inputsData.number
    );

    await expect(inputsPage.textInput).toHaveValue(
      inputsData.text
    );

    await expect(inputsPage.passwordInput).toHaveValue(
      inputsData.password
    );

    await expect(inputsPage.dateInput).toHaveValue(
      inputsData.date
    );
  });

  test('Display entered values in the Output section', async () => {
    await inputsPage.fillAllFields(inputsData);
    await inputsPage.displayButton.click();

    await expect(
      inputsPage.outputValue(inputsData.number)
    ).toBeVisible();

    await expect(
      inputsPage.outputValue(inputsData.text)
    ).toBeVisible();

    await expect(
      inputsPage.outputValue(inputsData.password)
    ).toBeVisible();

    await expect(
      inputsPage.outputValue(inputsData.date)
    ).toBeVisible();
  });

  test('Clear all fields after filling them', async () => {
    await inputsPage.fillAllFields(inputsData);
    await inputsPage.clearButton.click();

    await expect(inputsPage.numberInput).toHaveValue('');
    await expect(inputsPage.textInput).toHaveValue('');
    await expect(inputsPage.passwordInput).toHaveValue('');
    await expect(inputsPage.dateInput).toHaveValue('');
  });
});
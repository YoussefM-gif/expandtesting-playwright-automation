import { test, expect, Locator } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckboxesPage';

async function expectCheckboxState(
  checkbox: Locator,
  expectedState: boolean
): Promise<void> {
  if (expectedState) {
    await expect(checkbox).toBeChecked();
  } else {
    await expect(checkbox).not.toBeChecked();
  }
}

test.describe('Checkboxes automation tests', () => {
  let checkboxesPage: CheckboxesPage;

  test.beforeEach(async ({ page }) => {
    checkboxesPage = new CheckboxesPage(page);
    await checkboxesPage.open();

    await expect(checkboxesPage.heading).toBeVisible();
    await expect(checkboxesPage.checkboxes).toHaveCount(2);
  });

  test('Activate a checkbox', async () => {
    // Garantir que la checkbox commence désactivée
    await checkboxesPage.checkbox1.uncheck();
    await expect(checkboxesPage.checkbox1).not.toBeChecked();

    // L’activer
    await checkboxesPage.checkbox1.check();

    // Vérifier son nouvel état
    await expect(checkboxesPage.checkbox1).toBeChecked();
  });

  test('Deactivate a checkbox', async () => {
    // Garantir que la checkbox commence activée
    await checkboxesPage.checkbox2.check();
    await expect(checkboxesPage.checkbox2).toBeChecked();

    // La désactiver
    await checkboxesPage.checkbox2.uncheck();

    // Vérifier son nouvel état
    await expect(checkboxesPage.checkbox2).not.toBeChecked();
  });

  test('Toggle the state of multiple checkboxes', async () => {
    // Préparer deux états différents
    await checkboxesPage.checkbox1.uncheck();
    await checkboxesPage.checkbox2.check();

    // Inverser les deux états
    await checkboxesPage.checkbox1.click();
    await checkboxesPage.checkbox2.click();

    await expect(checkboxesPage.checkbox1).toBeChecked();
    await expect(checkboxesPage.checkbox2).not.toBeChecked();
  });

  test('Check checkbox states after page reload', async ({ page }) => {
    // Enregistrer les états initiaux
    const initialCheckbox1 =
      await checkboxesPage.checkbox1.isChecked();

    const initialCheckbox2 =
      await checkboxesPage.checkbox2.isChecked();

    // Mettre les checkboxes dans les états opposés
    await checkboxesPage.checkbox1.setChecked(!initialCheckbox1);
    await checkboxesPage.checkbox2.setChecked(!initialCheckbox2);

    // Recharger la page
    await page.reload();

    // Vérifier si la page revient aux états initiaux
    await expectCheckboxState(
      checkboxesPage.checkbox1,
      initialCheckbox1
    );

    await expectCheckboxState(
      checkboxesPage.checkbox2,
      initialCheckbox2
    );
  });
});
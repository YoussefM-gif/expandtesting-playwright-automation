import { test, expect } from '@playwright/test';
import { AutocompletePage } from '../pages/AutocompletePage';

test.describe('Autocomplete automation tests', () => {
  let autocompletePage: AutocompletePage;

  test.beforeEach(async ({ page }) => {
    autocompletePage = new AutocompletePage(page);
    await autocompletePage.open();

    await expect(autocompletePage.heading).toBeVisible();
    await expect(
      autocompletePage.countryInput
    ).toBeVisible();
  });

  test('Search, select and display Canada in the field', async () => {
    // Écrire une partie du nom pour déclencher l’autocomplete
    await autocompletePage.searchCountry('Can');

    // Vérifier que Canada apparaît dans la liste
    const canadaSuggestion =
      autocompletePage.countrySuggestion('Canada');

    await expect(canadaSuggestion).toBeVisible();

    // Sélectionner Canada
    await autocompletePage.selectCountry('Canada');

    // Vérifier que la valeur sélectionnée apparaît dans le champ
    await expect(
      autocompletePage.countryInput
    ).toHaveValue('Canada');
  });
});
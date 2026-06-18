import { Locator, Page } from '@playwright/test';

export class AutocompletePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly countryInput: Locator;
  readonly suggestionList: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Autocomplete page for Automation Testing Practice',
    });

    this.countryInput = page.locator('#country');

    this.suggestionList = page.locator(
      '#countryautocomplete-list'
    );

    this.submitButton = page.getByRole('button', {
      name: 'Submit',
    });
  }

  async open(): Promise<void> {
    await this.page.goto(
      'https://practice.expandtesting.com/autocomplete'
    );
  }

  async searchCountry(searchText: string): Promise<void> {
    await this.countryInput.fill(searchText);
  }

  countrySuggestion(country: string): Locator {
    return this.suggestionList.getByText(country, {
      exact: true,
    });
  }

  async selectCountry(country: string): Promise<void> {
    await this.countrySuggestion(country).click();
  }
}
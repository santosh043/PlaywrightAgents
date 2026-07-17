import { type Page, type Locator } from '@playwright/test';

export class CountryPage {
  readonly page: Page;
  readonly countryDropdown: Locator;
  readonly termsCheckbox: Locator;
  readonly proceedButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.countryDropdown = page.locator('select');
    this.termsCheckbox = page.locator('input[type="checkbox"]');
    this.proceedButton = page.locator('button:has-text("Proceed")');
  }

  async selectCountry(country: string) {
    await this.countryDropdown.selectOption(country);
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async proceed() {
    await this.proceedButton.click();
  }
}

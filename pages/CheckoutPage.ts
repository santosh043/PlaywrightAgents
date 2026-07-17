import { type Page, type Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly promoCodeInput: Locator;
  readonly applyButton: Locator;
  readonly placeOrderButton: Locator;
  readonly cartTable: Locator;
  readonly noOfItems: Locator;
  readonly totalAmount: Locator;
  readonly discount: Locator;
  readonly totalAfterDiscount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.promoCodeInput = page.locator('input.promoCode');
    this.applyButton = page.locator('button:has-text("Apply")');
    this.placeOrderButton = page.locator('button:has-text("Place Order")');
    this.cartTable = page.locator('table.cartTable');
    this.noOfItems = page.locator('text=No. of Items');
    this.totalAmount = page.locator('text=Total Amount');
    this.discount = page.locator('text=Discount');
    this.totalAfterDiscount = page.locator('text=Total After Discount');
  }
}

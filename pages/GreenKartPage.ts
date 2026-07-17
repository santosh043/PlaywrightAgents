import { type Page, type Locator } from '@playwright/test';

export class GreenKartPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly cartItemsCount: Locator;
  readonly cartTotalPrice: Locator;
  readonly cartIcon: Locator;
  readonly cartOverlay: Locator;
  readonly cartOverlayItems: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('input[type="search"]');
    this.searchButton = page.locator('.search-button');
    this.cartItemsCount = page.locator('table tbody tr:first-child td:last-child strong');
    this.cartTotalPrice = page.locator('table tbody tr:last-child td:last-child strong');
    this.cartIcon = page.locator('a[href="#"] img[alt="Cart"]');
    this.cartOverlay = page.locator('.cart-preview.active');
    this.cartOverlayItems = page.locator('.cart-preview.active .cart-item');
    this.proceedToCheckoutButton = page.locator('button:has-text("PROCEED TO CHECKOUT")');
  }

  async goto() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  /**
   * Returns the product card locator for a given product name.
   */
  productCard(productName: string): Locator {
    return this.page.locator('.product', {
      has: this.page.locator('h4.product-name', { hasText: productName }),
    });
  }

  /**
   * Returns the ADD TO CART button for a specific product.
   */
  addToCartButton(productName: string): Locator {
    return this.productCard(productName).locator('.product-action button');
  }

  /**
   * Returns the quantity increment (+) button for a specific product.
   */
  incrementButton(productName: string): Locator {
    return this.productCard(productName).locator('.stepper-input a.increment');
  }

  /**
   * Returns the quantity decrement (-) button for a specific product.
   */
  decrementButton(productName: string): Locator {
    return this.productCard(productName).locator('.stepper-input a.decrement');
  }

  /**
   * Returns the quantity input for a specific product.
   */
  quantityInput(productName: string): Locator {
    return this.productCard(productName).locator('.stepper-input input.quantity');
  }

  /**
   * Clicks ADD TO CART for the given product.
   */
  async addProductToCart(productName: string) {
    await this.addToCartButton(productName).click();
  }

  /**
   * Opens the cart overlay by clicking the cart icon.
   */
  async openCart() {
    await this.cartIcon.click();
  }

  /**
   * Gets the cart item locator in the overlay by product name.
   */
  cartItemInOverlay(productName: string): Locator {
    return this.cartOverlay.locator('.cart-item', { hasText: productName });
  }

  /**
   * Gets the remove (×) button for a cart item in the overlay.
   */
  removeButtonForItem(productName: string): Locator {
    return this.cartItemInOverlay(productName).locator('a.product-remove');
  }

  /**
   * Gets the displayed item count text from the cart header (e.g. "1").
   */
  async getCartItemCount(): Promise<number> {
    const text = await this.cartItemsCount.textContent();
    return text ? parseInt(text.trim(), 10) : 0;
  }

  /**
   * Gets the displayed total price text from the cart header (e.g. "120").
   */
  async getCartTotalPrice(): Promise<number> {
    const text = await this.cartTotalPrice.textContent();
    return text ? parseInt(text.trim(), 10) : 0;
  }
}

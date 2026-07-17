// spec: specs/test-plan.md
// seed: tests/seed.spec.ts
// Suite: 2. Shopping Cart Functionality

import { test, expect } from '@playwright/test';
import { GreenKartPage } from '../../pages/GreenKartPage';

test.describe('Shopping Cart Functionality', () => {
  test('Should add a single item to the cart', async ({ page }) => {
    const greenKartPage = new GreenKartPage(page);

    // 1. Navigate to the home page
    //    expect: The cart should show Items: 0 and Price: 0
    await greenKartPage.goto();
    await expect(greenKartPage.cartItemsCount).toHaveText('0');
    await expect(greenKartPage.cartTotalPrice).toHaveText('0');

    // 2. Click 'ADD TO CART' for Brocolli - 1 Kg
    //    expect: The cart header should update to show Items: 1
    //    expect: The cart header should update to show Price: 120
    await greenKartPage.addToCartButton('Brocolli - 1 Kg').click();
    await expect(greenKartPage.cartItemsCount).toHaveText('1');
    await expect(greenKartPage.cartTotalPrice).toHaveText('120');

    // 3. Click the Cart icon to open the cart overlay
    //    expect: The cart overlay should show Brocolli - 1 Kg with quantity 1 No.
    //    expect: The cart total should display ₹ 120
    //    expect: A '×' remove button should be visible for the item
    //    expect: A 'PROCEED TO CHECKOUT' button should be visible
    await greenKartPage.openCart();
    await expect(greenKartPage.cartItemInOverlay('Brocolli')).toBeVisible();
    await expect(
      greenKartPage.cartItemInOverlay('Brocolli').locator('.product-total .amount')
    ).toHaveText('120');
    await expect(greenKartPage.removeButtonForItem('Brocolli')).toBeVisible();
    await expect(greenKartPage.proceedToCheckoutButton).toBeVisible();
  });
});

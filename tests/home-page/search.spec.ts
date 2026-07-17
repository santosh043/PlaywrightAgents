// spec: specs/test-plan.md
// seed: tests/seed.spec.ts
// Suite: 1. Home Page - Product Browsing

import { test, expect } from '@playwright/test';
import { GreenKartPage } from '../../pages/GreenKartPage';

test.describe('Home Page - Product Browsing', () => {
  test('Should search for products using the search bar', async ({ page }) => {
    const greenKartPage = new GreenKartPage(page);

    // 1. Navigate to the home page
    //    expect: The search bar with placeholder 'Search for Vegetables and Fruits' should be visible
    await greenKartPage.goto();
    await expect(greenKartPage.searchBox).toBeVisible();
    await expect(greenKartPage.searchBox).toHaveAttribute('placeholder', 'Search for Vegetables and Fruits');

    // 2. Type 'Brocolli' in the search box and click the search button
    //    expect: Only Brocolli product should be visible in the grid
    //    expect: Other products should be filtered out
    await greenKartPage.searchBox.fill('Brocolli');
    await greenKartPage.searchButton.click();
    await expect(greenKartPage.productCard('Brocolli - 1 Kg')).toBeVisible();

    // 3. Clear the search and search for 'Potato'
    //    expect: Potato - 1 Kg should be displayed
    await greenKartPage.searchBox.fill('Potato');
    await greenKartPage.searchButton.click();
    await expect(greenKartPage.productCard('Potato - 1 Kg')).toBeVisible();

    // 4. Search for a non-existent product like 'xyz123'
    //    expect: No products should be displayed
    //    expect: The grid should show an empty or no-results state
    await greenKartPage.searchBox.fill('xyz123');
    await greenKartPage.searchButton.click();
    await expect(page.locator('text=Sorry, no products matched your search!')).toBeVisible();

    // 5. Clear the search to show all products again
    //    expect: All 30 products should be visible again
    await greenKartPage.searchBox.fill('');
    await greenKartPage.searchButton.click();
    await expect(greenKartPage.productCard('Brocolli - 1 Kg')).toBeVisible();
    await expect(greenKartPage.productCard('Cauliflower - 1 Kg')).toBeVisible();
    await expect(greenKartPage.productCard('Tomato - 1 Kg')).toBeVisible();
  });
});

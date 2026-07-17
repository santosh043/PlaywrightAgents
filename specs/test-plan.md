# GreenKart Shopping Application Test Plan

## Application Overview

GreenKart is an e-commerce web application for purchasing vegetables, fruits, and dry fruits online. The application features a product listing page with 30 items, a shopping cart system, promo code application, checkout flow with country selection, and a Top Deals page with sortable tabular data and pagination. This test plan covers all major user flows and edge cases.

## Test Scenarios

### 1. Home Page - Product Browsing

**Seed:** `tests/seed.spec.ts`

#### 1.1. Should display all 30 products on the home page

**File:** `tests/home-page/product-listing.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: The page title should be 'GreenKart - veg and fruits kart'
    - expect: The GREENKART logo should be visible in the header
  2. Scroll through the entire product grid
    - expect: A total of 30 product cards should be displayed
    - expect: Each product card should show an image, product name, price, quantity controls, and ADD TO CART button
  3. Verify known products like Brocolli (₹120), Cauliflower (₹60), Tomato (₹16), Almonds (₹200)
    - expect: Brocolli - 1 Kg with price ₹120 should exist
    - expect: Cauliflower - 1 Kg with price ₹60 should exist
    - expect: Tomato - 1 Kg with price ₹16 should exist
    - expect: Almonds - 1/4 Kg with price ₹200 should exist

#### 1.2. Should search for products using the search bar

**File:** `tests/home-page/search.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: The search bar with placeholder 'Search for Vegetables and Fruits' should be visible
  2. Type 'Brocolli' in the search box and click the search button
    - expect: Only Brocolli product should be visible in the grid
    - expect: Other products should be filtered out
  3. Clear the search and search for 'Potato'
    - expect: Potato - 1 Kg should be displayed
  4. Search for a non-existent product like 'xyz123'
    - expect: No products should be displayed
    - expect: The grid should show an empty or no-results state
  5. Clear the search to show all products again
    - expect: All 30 products should be visible again

#### 1.3. Should adjust product quantity using +/- controls

**File:** `tests/home-page/quantity-controls.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: The Brocolli product card should show a quantity spinner with default value '1'
  2. Click the '+' button for Brocolli to increase quantity to 3
    - expect: The quantity spinner should show '3'
  3. Click the '-' button to decrease quantity to 1
    - expect: The quantity spinner should show '1'
  4. Click the '-' button when quantity is 1
    - expect: The quantity should not go below 1
    - expect: The minimum value should be 1

### 2. Shopping Cart Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Should add a single item to the cart

**File:** `tests/cart/add-single-item.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: The cart should show Items: 0 and Price: 0
  2. Click 'ADD TO CART' for Brocolli - 1 Kg
    - expect: The cart header should update to show Items: 1
    - expect: The cart header should update to show Price: 120
  3. Click the Cart icon to open the cart overlay
    - expect: The cart overlay should show Brocolli - 1 Kg with quantity 1 No.
    - expect: The cart total should display ₹ 120
    - expect: A '×' remove button should be visible for the item
    - expect: A 'PROCEED TO CHECKOUT' button should be visible

#### 2.2. Should add multiple items to the cart

**File:** `tests/cart/add-multiple-items.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: Cart should show 0 items
  2. Add Brocolli (₹120) to the cart
    - expect: Cart should show Items: 1
  3. Add Cauliflower (₹60) to the cart
    - expect: Cart should show Items: 2
  4. Add Tomato (₹16) to the cart
    - expect: Cart should show Items: 3
  5. Open the cart overlay
    - expect: Cart overlay should list Brocolli, Cauliflower, and Tomato
    - expect: Total price should be ₹ 196 (120+60+16)

#### 2.3. Should remove an item from the cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: Cart should be empty
  2. Add Brocolli and Cauliflower to the cart
    - expect: Cart should show Items: 2
  3. Open the cart overlay
    - expect: Both items should be listed
  4. Click the '×' remove button for Brocolli
    - expect: Brocolli should be removed from the cart
    - expect: Cart should show Items: 1
    - expect: Only Cauliflower should remain
  5. Remove the remaining Cauliflower item
    - expect: Cart should show Items: 0
    - expect: Price should be ₹ 0
    - expect: The cart overlay should show 'Your cart is empty!' message

#### 2.4. Should add items with adjusted quantities

**File:** `tests/cart/add-with-quantity.spec.ts`

**Steps:**
  1. Navigate to the home page
    - expect: Cart should be empty
  2. Increase Brocolli quantity to 3 using the '+' button
    - expect: Quantity spinner shows 3
  3. Click 'ADD TO CART' for Brocolli
    - expect: Cart Items should reflect quantity
    - expect: Cart Price should reflect 3 × ₹120 = ₹360
  4. Open the cart overlay
    - expect: The item should show the correct quantity and total price

### 3. Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 3.1. Should complete the full checkout flow successfully

**File:** `tests/checkout/full-checkout.spec.ts`

**Steps:**
  1. Navigate to the home page and add Brocolli to the cart
    - expect: Item added successfully, cart shows 1 item
  2. Open the cart overlay and click 'PROCEED TO CHECKOUT'
    - expect: Page should navigate to the cart page (#/cart)
  3. Verify the cart page displays the correct item details
    - expect: The cart table should show Brocolli - 1 Kg
    - expect: Quantity should be 1
    - expect: Price and Total should both be ₹ 120
  4. Click 'Place Order'
    - expect: Page should navigate to the country selection page (#/country)
  5. Select 'India' from the country dropdown
    - expect: India should be selected in the dropdown
  6. Check the 'Agree to Terms & Conditions' checkbox
    - expect: The checkbox should be checked
  7. Click the 'Proceed' button
    - expect: Order should be placed successfully

#### 3.2. Should validate checkout without accepting terms

**File:** `tests/checkout/checkout-without-terms.spec.ts`

**Steps:**
  1. Navigate through checkout to the country page with an item in cart
    - expect: Country selection page should be displayed
  2. Select a country from the dropdown
    - expect: Country is selected
  3. Click 'Proceed' without checking the Terms & Conditions checkbox
    - expect: The form should show a validation error
    - expect: The order should not be placed

#### 3.3. Should validate checkout without selecting a country

**File:** `tests/checkout/checkout-without-country.spec.ts`

**Steps:**
  1. Navigate through checkout to the country page with an item in cart
    - expect: Country selection page should be displayed
  2. Check the Terms & Conditions checkbox without selecting a country
    - expect: Checkbox is checked
  3. Click 'Proceed'
    - expect: The form should show a validation error for missing country selection
    - expect: The order should not proceed

#### 3.4. Should proceed to checkout with empty cart

**File:** `tests/checkout/empty-cart-checkout.spec.ts`

**Steps:**
  1. Navigate to the home page with no items in cart
    - expect: Cart shows Items: 0
  2. Click the Cart icon and then click 'PROCEED TO CHECKOUT'
    - expect: The page should navigate to the cart page
  3. Verify the cart page
    - expect: The cart should show empty state or 0 items
    - expect: The Place Order button behavior should be verified

### 4. Promo Code Functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1. Should attempt to apply a promo code on the checkout page

**File:** `tests/promo/promo-code.spec.ts`

**Steps:**
  1. Navigate to the checkout/cart page with an item in cart
    - expect: The promo code input field and Apply button should be visible
  2. Enter an invalid promo code like 'INVALID123' and click 'Apply'
    - expect: The system should indicate that the promo code is invalid or not found
  3. Verify the discount remains at 0%
    - expect: Discount should show 0%
    - expect: Total After Discount should equal Total Amount

#### 4.2. Should verify the order summary calculations on checkout page

**File:** `tests/promo/order-summary.spec.ts`

**Steps:**
  1. Navigate to the checkout page with Brocolli (₹120) in cart
    - expect: Number of Items should show 1
    - expect: Total Amount should show ₹ 120
  2. Add Cauliflower (₹60) and Tomato (₹16) to cart, then return to checkout page
    - expect: Number of Items should show 3
    - expect: Total Amount should show ₹ 196 (120+60+16)
  3. Verify the discount and total after discount are correctly displayed
    - expect: Discount should show 0%
    - expect: Total After Discount should equal the Total Amount

### 5. Top Deals / Offers Page

**Seed:** `tests/seed.spec.ts`

#### 5.1. Should display the Top Deals page with paginated table

**File:** `tests/top-deals/page-display.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page by clicking 'Top Deals' link or navigating to #/offers
    - expect: Page should show a data table with columns: Veg/fruit name, Price, Discount price
  2. Verify page size selector shows options 5, 10, 20 with default 5 selected
    - expect: Default page size should be 5
    - expect: Only 5 items should appear per page
  3. Verify pagination controls are visible
    - expect: First, Previous, 1, 2, 3, 4, Next, Last buttons should be visible
    - expect: Current page (1) should be highlighted

#### 5.2. Should sort the table by clicking column headers

**File:** `tests/top-deals/sorting.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page
    - expect: Table is displayed with Veg/fruit name column sortable
  2. Click on 'Veg/fruit name' column header to sort ascending
    - expect: Items should be sorted alphabetically A-Z
  3. Click on 'Veg/fruit name' column header again to sort descending
    - expect: Items should be sorted alphabetically Z-A
  4. Click on 'Price' column header
    - expect: Items should be sorted by price ascending
  5. Click on 'Price' column header again
    - expect: Items should be sorted by price descending

#### 5.3. Should search for products on the Top Deals page

**File:** `tests/top-deals/search.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page
    - expect: Search box labeled 'Search:' should be visible
  2. Type 'Tomato' in the search box
    - expect: Only items matching 'Tomato' should be displayed in the table
  3. Clear the search and type 'Potato'
    - expect: Only 'Potato' should appear in the results
  4. Search for a non-existent term like 'xyz'
    - expect: No rows should be displayed or a 'No matching records found' message should appear

#### 5.4. Should navigate through pagination pages

**File:** `tests/top-deals/pagination.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page with page size set to 5
    - expect: First 5 items should be displayed on page 1
  2. Click 'Next' or page '2' button
    - expect: Page 2 should be active
    - expect: Next set of 5 items should be displayed
  3. Click 'Next' to go to page 3, then 'Previous' to go back to page 2
    - expect: Page 2 should be active again
  4. Click 'First' button
    - expect: Page 1 should be displayed
  5. Click 'Last' button
    - expect: The last page should be displayed

#### 5.5. Should change page size and verify data display

**File:** `tests/top-deals/page-size.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page
    - expect: Default page size is 5
  2. Change page size from 5 to 10
    - expect: 10 items should be displayed per page
  3. Change page size from 10 to 20
    - expect: 20 items should be displayed per page
  4. Verify pagination updates accordingly
    - expect: Number of pages should reduce when page size increases

#### 5.6. Should verify delivery date selector functionality

**File:** `tests/top-deals/delivery-date.spec.ts`

**Steps:**
  1. Navigate to the Top Deals page
    - expect: The delivery date section should be visible at the bottom
  2. Verify the date fields display day, month, and year
    - expect: Day, month, and year spinbuttons should be present
  3. Click the increment button on the day
    - expect: Day should increase by 1
  4. Click the decrement button on the day
    - expect: Day should decrease by 1

### 6. Navigation and Cross-page Flows

**Seed:** `tests/seed.spec.ts`

#### 6.1. Should navigate between all major pages

**File:** `tests/navigation/page-navigation.spec.ts`

**Steps:**
  1. Start on the home page
    - expect: Home page is loaded with product grid
  2. Click the 'Top Deals' link
    - expect: Should navigate to the Top Deals page with the offers table
  3. Click the 'Flight Booking' link
    - expect: Should open a new page/tab to the flight booking practice site
  4. Return to the main application
    - expect: Able to navigate back to GreenKart home page

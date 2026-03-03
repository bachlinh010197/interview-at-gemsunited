import { test, expect } from '@playwright/test';

test.describe('Store smoke tests', () => {
  test('homepage loads and shows products', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Gems United');
    await expect(page.locator('text=Featured Products')).toBeVisible();
  });

  test('products page loads', async ({ page }) => {
    await page.goto('/products');
    await expect(page.locator('h1')).toContainText('All Products');
  });

  test('product detail page loads', async ({ page }) => {
    await page.goto('/products/classic-leather-bag');
    await expect(page.locator('h1')).toContainText('Classic Leather Bag');
    await expect(page.locator('text=Add to Cart')).toBeVisible();
  });

  test('cart page loads', async ({ page }) => {
    await page.goto('/cart');
    await expect(page.locator('h1')).toContainText('Shopping Cart');
  });

  test('search page works', async ({ page }) => {
    await page.goto('/search?q=leather');
    await expect(page.locator('text=Classic Leather Bag')).toBeVisible();
  });

  test('404 page for invalid route', async ({ page }) => {
    await page.goto('/invalid-page');
    await expect(page.locator('text=404')).toBeVisible();
  });
});

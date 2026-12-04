import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('ui-menu', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/components/ui-menu/test/ui-menu.e2e.html');
  });

  test('should display the menu when clicking the trigger', async ({ page }) => {
    const trigger = page.locator('#trigger');
    const menu = page.locator('ui-menu ul[role="menu"]');

    await expect(menu).not.toBeVisible();

    await trigger.click();

    await expect(menu).toBeVisible();
  });

  test('should display all menu items when opened', async ({ page }) => {
    await page.locator('#trigger').click();

    const menuItems = page.getByRole('menuitem');

    await expect(menuItems).toHaveCount(5);
    await expect(menuItems.nth(0)).toHaveText('Item 1');
    await expect(menuItems.nth(1)).toHaveText('Item 2');
  });

  test('should close the menu after clicking an item', async ({ page }) => {
    await page.locator('#trigger').click();

    const menu = page.locator('ui-menu ul[role="menu"]');

    await page.getByRole('menuitem', { name: 'Item 1' }).click();

    await expect(menu).not.toBeVisible();
  });
});

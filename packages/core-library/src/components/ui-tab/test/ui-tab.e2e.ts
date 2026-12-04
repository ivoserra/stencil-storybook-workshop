import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';
import AxeBuilder from '@axe-core/playwright';

const PAGE = '/components/ui-tab/test/ui-tab.e2e.html';

test.describe('Tabs Component', () => {
  test.describe('Given a value 1 to the tab context', () => {
    test('should show Tab 1 and its panel as active', async ({ page }) => {
      await page.goto(PAGE);

      // accessibility
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .disableRules(['landmark-one-main', 'page-has-heading-one', 'region'])
        .analyze()
        .then(({ violations }) => expect(violations).toEqual([]));


      await expect(page).toHaveScreenshot();

      const tab1 = page.getByRole('tab', { name: 'Tab 1' });
      const tab2 = page.getByRole('tab', { name: 'Tab 2' });

      const panel1Id = await tab1.getAttribute('aria-controls');

      const panel1 = page.locator(`#${panel1Id}`);

      await expect(tab1).toBeVisible();
      await expect(tab1).toHaveAttribute('aria-selected', 'true');

      await expect(tab2).toHaveAttribute('aria-selected', 'false');

      await expect(panel1).toBeVisible();
      await expect(panel1).toHaveText('Content for Tab 1');
      await expect(panel1).toHaveAttribute('aria-hidden', 'false');

      const tab1Id = await tab1.getAttribute('id');

      await expect(tab1).toHaveAttribute('aria-controls', panel1Id!);
      await expect(panel1).toHaveAttribute('aria-labelledby', tab1Id!);

      const panel2Id = await tab2.getAttribute('aria-controls');

      await expect(page.locator(`#${panel2Id}`)).toBeHidden();

      //await expect(page).toHaveScreenshot();
    });

    test('should activate Tab 2 and its panel when clicked', async ({ page }) => {
      await page.goto(PAGE);

      const tab1 = page.getByRole('tab', { name: 'Tab 1' });
      const tab2 = page.getByRole('tab', { name: 'Tab 2' });

      await tab2.click();

      const panel1Id = await tab1.getAttribute('aria-controls');
      const panel2Id = await tab2.getAttribute('aria-controls');

      const panel1 = page.locator(`#${panel1Id}`);
      const panel2 = page.locator(`#${panel2Id}`);

      await expect(tab1).toHaveAttribute('aria-selected', 'false');
      await expect(tab2).toHaveAttribute('aria-selected', 'true');

      await expect(panel1).toBeHidden();
      await expect(panel2).toBeVisible();

      await expect(panel1).toHaveAttribute('aria-hidden', 'true');
      await expect(panel2).toHaveAttribute('aria-hidden', 'false');

      await expect(panel2).toHaveText('Content for Tab 2');
    });
  });
});

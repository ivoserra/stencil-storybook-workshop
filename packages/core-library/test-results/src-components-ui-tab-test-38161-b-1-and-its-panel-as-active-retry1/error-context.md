# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: src/components/ui-tab/test/ui-tab.e2e.ts >> Tabs Component >> Given a value 1 to the tab context >> should show Tab 1 and its panel as active
- Location: src/components/ui-tab/test/ui-tab.e2e.ts:9:5

# Error details

```
Error: expect(page).toHaveScreenshot(expected) failed

  398 pixels (ratio 0.01 of all image pixels) are different.

Call log:
  - Expect "toHaveScreenshot" with timeout 10000ms
    - verifying given screenshot expectation
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - 398 pixels (ratio 0.01 of all image pixels) are different.
  - waiting 100ms before taking screenshot
  - taking page screenshot
    - disabled all CSS animations
  - waiting for fonts to load...
  - fonts loaded
  - captured a stable screenshot
  - 398 pixels (ratio 0.01 of all image pixels) are different.

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - heading "UI TABS" [level=1] [ref=e2]
  - generic [ref=e3]:
    - tablist [ref=e5]:
      - tab "Tab 1" [selected] [ref=e7] [cursor=pointer]
      - tab "Tab 2" [ref=e9] [cursor=pointer]
      - tab "Tab 3" [ref=e11] [cursor=pointer]
      - tab "Tab 4" [ref=e13] [cursor=pointer]
    - tabpanel "Tab 1" [ref=e15]: Content for Tab 1
```

# Test source

```ts
  1  | 
  2  | import { expect } from '@playwright/test';
  3  | import { test } from '@stencil/playwright';
  4  | 
  5  | const PAGE = '/components/ui-tab/test/ui-tab.e2e.html';
  6  | 
  7  | test.describe('Tabs Component', () => {
  8  |   test.describe('Given a value 1 to the tab context', () => {
  9  |     test('should show Tab 1 and its panel as active', async ({ page }) => {
  10 |       await page.goto(PAGE);
  11 | 
  12 |       const tab1 = page.getByRole('tab', { name: 'Tab 1' });
  13 |       const tab2 = page.getByRole('tab', { name: 'Tab 2' });
  14 | 
  15 |       const panel1Id = await tab1.getAttribute('aria-controls');
  16 | 
  17 |       const panel1 = page.locator(`#${panel1Id}`);
  18 | 
  19 |       await expect(tab1).toBeVisible();
  20 |       await expect(tab1).toHaveAttribute('aria-selected', 'true');
  21 | 
  22 |       await expect(tab2).toHaveAttribute('aria-selected', 'false');
  23 | 
  24 |       await expect(panel1).toBeVisible();
  25 |       await expect(panel1).toHaveText('Content for Tab 1');
  26 |       await expect(panel1).toHaveAttribute('aria-hidden', 'false');
  27 | 
  28 |       const tab1Id = await tab1.getAttribute('id');
  29 | 
  30 |       await expect(tab1).toHaveAttribute('aria-controls', panel1Id!);
  31 |       await expect(panel1).toHaveAttribute('aria-labelledby', tab1Id!);
  32 | 
  33 |       const panel2Id = await tab2.getAttribute('aria-controls');
  34 | 
  35 |       await expect(page.locator(`#${panel2Id}`)).toBeHidden();
  36 | 
> 37 |       await expect(page).toHaveScreenshot();
     |                          ^ Error: expect(page).toHaveScreenshot(expected) failed
  38 |     });
  39 | 
  40 |     test('should activate Tab 2 and its panel when clicked', async ({ page }) => {
  41 |       await page.goto(PAGE);
  42 | 
  43 |       const tab1 = page.getByRole('tab', { name: 'Tab 1' });
  44 |       const tab2 = page.getByRole('tab', { name: 'Tab 2' });
  45 | 
  46 |       await tab2.click();
  47 | 
  48 |       const panel1Id = await tab1.getAttribute('aria-controls');
  49 |       const panel2Id = await tab2.getAttribute('aria-controls');
  50 | 
  51 |       const panel1 = page.locator(`#${panel1Id}`);
  52 |       const panel2 = page.locator(`#${panel2Id}`);
  53 | 
  54 |       await expect(tab1).toHaveAttribute('aria-selected', 'false');
  55 |       await expect(tab2).toHaveAttribute('aria-selected', 'true');
  56 | 
  57 |       await expect(panel1).toBeHidden();
  58 |       await expect(panel2).toBeVisible();
  59 | 
  60 |       await expect(panel1).toHaveAttribute('aria-hidden', 'true');
  61 |       await expect(panel2).toHaveAttribute('aria-hidden', 'false');
  62 | 
  63 |       await expect(panel2).toHaveText('Content for Tab 2');
  64 |     });
  65 |   });
  66 | });
  67 | 
```
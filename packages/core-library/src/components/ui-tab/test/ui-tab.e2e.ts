import { newE2EPage } from '@stencil/core/testing';
import { describe, expect, it } from '@stencil/vitest';

describe('ui-tabs', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<ui-tab></ui-tab>');

    const element = await page.find('ui-tab');
    expect(element).toHaveClass('hydrated');
  });
});

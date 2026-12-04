import { h } from '@stencil/core';
import { render } from '@stencil/vitest';
import { describe, it, expect, vi } from 'vitest';

import '../ui-menu';

import type { UIMenuItem } from '../ui-menu.types';

describe('Menu Component', () => {
  async function renderMenu(items?: UIMenuItem[]) {
    const menuItems = items || [
      {
        id: 'item1',
        label: 'Item 1',
        icon: 'notification',
        onClick: vi.fn(),
      },
      {
        id: 'item2',
        label: 'Item 2',
        icon: 'settings',
        onClick: vi.fn(),
      },
      {
        id: 'item3',
        label: 'Item 3',
        icon: 'delete',
        onClick: vi.fn(),
      },
      {
        id: 'item4',
        label: 'Item 4',
        icon: 'edit',
        onClick: vi.fn(),
      },
      {
        id: 'item5',
        label: 'Item 5',
        icon: 'menu',
        onClick: vi.fn(),
      },
    ];

    return render(
      <ui-menu open={false} data={menuItems}>
        <button id="trigger">Menu Trigger</button>
      </ui-menu>,
    );
  }

  describe('When clicking on a trigger', () => {
    it('should toggle the menu visibility', async () => {
      const { root, waitForChanges } = await renderMenu();

      const list = root.shadowRoot?.querySelector<HTMLUListElement>('ul[role="menu"]');

      expect(list?.style.display).toBe('none');

      const button = root.querySelector<HTMLButtonElement>('#trigger');

      button?.addEventListener('click', () => {
        (root as HTMLUiMenuElement).open = true;
      });

      button?.click();

      await waitForChanges();

      expect(list?.style.display).toBe('block');
    });
  });

  describe('When clicking on the first option', () => {
    it('should call the onClick handler for Item 1 and close menu', async () => {
      const onClickMock = vi.fn();

      const { root, waitForChanges } = await renderMenu([
        {
          id: 'item1',
          label: 'Item 1',
          icon: 'notification',
          onClick: onClickMock,
        },
      ]);

      const button = root.querySelector<HTMLButtonElement>('#trigger');

      button?.click();

      (root as HTMLUiMenuElement).open = true;

      await waitForChanges();

      const item = root.shadowRoot?.querySelector<HTMLButtonElement>('button[role="menuitem"]');

      item?.click();

      await waitForChanges();

      expect(onClickMock).toHaveBeenCalled();

      const list = root.shadowRoot?.querySelector<HTMLUListElement>('ul[role="menu"]');

      expect(list?.style.display).toBe('none');
    });
  });
});

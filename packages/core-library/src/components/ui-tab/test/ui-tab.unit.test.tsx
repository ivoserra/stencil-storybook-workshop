import { render } from '@stencil/vitest';
import { h } from '@stencil/core';
import { describe, it, expect, vi } from 'vitest';
import '../ui-tab-context';
import '../ui-tab-list';
import '../ui-tab';
import '../ui-tab-panel';

global.MutationObserver = class {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords(): MutationRecord[] {
    return [];
  }
} as unknown as typeof MutationObserver;

describe('Tabs Component', () => {
  /*   it('should register tab components', () => {
    expect(customElements.get('ui-tab-context')).toBeDefined();
    expect(customElements.get('ui-tab-list')).toBeDefined();
    expect(customElements.get('ui-tab')).toBeDefined();
    expect(customElements.get('ui-tab-panel')).toBeDefined();
  }); */
  async function renderTabs() {
    const { root } = await render(
      <ui-tab-context value="1">
        <ui-tab-list>
          <ui-tab value="1" label="Tab 1"></ui-tab>
          <ui-tab value="2" label="Tab 2"></ui-tab>
          <ui-tab value="3" label="Tab 3"></ui-tab>
          <ui-tab value="4" label="Tab 4"></ui-tab>
          <ui-tab value="5" label="Tab 5"></ui-tab>
        </ui-tab-list>
        <ui-tab-panel value="1">Content for Tab 1</ui-tab-panel>
        <ui-tab-panel value="2">Content for Tab 2</ui-tab-panel>
        <ui-tab-panel value="3">Content for Tab 3</ui-tab-panel>
        <ui-tab-panel value="4">Content for Tab 4</ui-tab-panel>
        <ui-tab-panel value="5">Content for Tab 5</ui-tab-panel>
      </ui-tab-context>,
    );

    return { root };
  }

  describe('Given a value 1 to the tab context', () => {
    it('it should show the tab and panel with value 1 as active', async () => {
      const { root } = await renderTabs();

      const activeTab = root.querySelector('button[role="tab"].active');
      const activePanel = root.querySelector('div[role="tabpanel"]');

      const activeTabId = activeTab?.getAttribute('id');
      const activePanelId = activePanel?.getAttribute('id');

      expect(activeTab).toBeDefined();
      expect(activeTab?.textContent).toBe('Tab 1');
      expect(activeTab?.getAttribute('aria-selected')).not.toBeNull();
      expect(activeTab?.getAttribute('aria-controls')).toBe(activePanelId);

      expect(activePanel).toBeDefined();
      expect(activePanel?.textContent).toBe('Content for Tab 1');
      expect(activePanel?.getAttribute('aria-labelledby')).toBe(activeTabId);
      expect(activePanel?.getAttribute('aria-hidden')).toBeFalsy();
    });
  });

  describe('When selecting a tab', () => {
    it('it should update the active tab, panel and fire tabChange event', async () => {
      const mockTabChange = vi.fn();
      const { root } = await renderTabs();

      const tabElements = root.querySelectorAll('button[role="tab"]');
      const [tab1, tab2] = Array.from(tabElements) as HTMLButtonElement[];

      root.addEventListener('tabChange', mockTabChange);

      expect(root.getAttribute('value')).toBe('1');
      expect(tab1).toHaveClass('active');

      tab2.click();

      expect(mockTabChange).toHaveBeenCalledTimes(1);
      expect(root.getAttribute('value')).toBe('2');
    });
  });
});

import { Component, h, Element, Prop, State } from '@stencil/core';

@Component({
  tag: 'ui-tab-panel',
  styleUrl: 'ui-tab.scss',
  shadow: false,
})
export class UITabPanel {
  @Element() host?: HTMLUiTabElement;
  private context?: HTMLUiTabContextElement | null = null;
  private observer?: MutationObserver | undefined;

  @Prop({ reflect: true, mutable: true }) value?: string;
  @State() contextId?: string;
  @State() contextValue?: string;

  componentWillLoad() {
    this.context = this.host?.closest('ui-tab-context');

    if (this.context) {
      this.contextId = this.context.getAttribute('data-context-id') || '';

      if (typeof MutationObserver !== 'undefined') {
        this.syncValueFromContext();
        this.observer = new MutationObserver(this.syncValueFromContext.bind(this));
        this.observer.observe(this.context, {
          attributes: true,
          attributeFilter: ['value'],
        });
      }
    }
  }

  disconnectedCallback() {
    if (this.observer) {
      this.observer?.disconnect();
      this.observer = undefined;
    }
  }

  private syncValueFromContext() {
    this.contextValue = this.context?.getAttribute('value') || '';
  }

  /*   private updateContextValue(newValue: string) {
    if (this.context) {
      this.context.setAttribute('value', newValue);
    }
  } */

  render() {
    const isActive = this.contextValue === this.value;
    return (
      <div
        role="tabpanel"
        id={`tabpanel-${this.contextId}-${this.value}`}
        aria-labelledby={`tab-${this.contextId}-${this.value}`}
        aria-hidden={isActive ? 'false' : 'true'}
        hidden={!isActive}
        tabIndex={0}
        class={{ active: isActive }}
      >
        <slot />
      </div>
    );
  }
}

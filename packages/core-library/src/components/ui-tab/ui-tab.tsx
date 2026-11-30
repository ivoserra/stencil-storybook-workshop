import { Component, Element, Event, EventEmitter, h, Prop, State } from '@stencil/core';

@Component({
  tag: 'ui-tab',
  styleUrl: 'ui-tab.scss',
  shadow: true,
})
export class UITab {
  @Element() host?: HTMLUiTabElement;
  @Prop({ reflect: true, mutable: true }) value?: string;
  @Prop() label?: string;

  @State() contextId?: string;
  @State() contextValue?: string;

  @Event() tabChange!: EventEmitter<{ value: string }>;

  private context?: HTMLUiTabContextElement | null = null;
  private observer?: MutationObserver | undefined;

  componentWillLoad() {
    this.context = this.host?.closest('ui-tab-context');

    console.log('this.context', this.context);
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

  disconnectCallback() {
    if (this.observer) {
      this.observer?.disconnect();
      this.observer = undefined
    }
  }

  private syncValueFromContext() {
    this.contextValue = this.context?.getAttribute('value') || '';
  }

  private updateContextValue(newValue: string) {
    if (this.context) {
      this.context.setAttribute('value', newValue);
    }
  }

  private onClick(event: MouseEvent) {
    if (this.value !== undefined) {
      this.updateContextValue(this.value);
      this.tabChange.emit({ value: this.value })
    }
  }

  render() {
    const isActive = this.contextValue === this.value;

    return (
      <button
        role="tab"
        id={`tab-${this.contextId}-${this.value}`}
        aria-selected={isActive}
        aria-controls={`tabpanel-${this.contextId}-${this.value}`}
        class={{ active: isActive }}
        onClick={this.onClick.bind(this)}
      >
        <span>{this.label}</span>
      </button>
    );
  }
}

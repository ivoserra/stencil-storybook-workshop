import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'ui-tab-panel',
  styleUrl: 'ui-tab.scss',
  shadow: false,
})
export class UITabPanel {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}

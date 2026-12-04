import { Component, Prop, Event, EventEmitter, h } from '@stencil/core';
import { UIIcon } from '../ui-icon/ui-icon';

/**
 * `ui-button` is a component for rendering buttons with different styles and icons.
 */
@Component({
  tag: 'ui-button',
  styleUrl: 'ui-button.scss',
  shadow: true,
})
export class UIButton {

    /**
   * The variant of the button.
   * Can be 'primary', 'secondary', or 'tertiary'.
   * Defaults to 'primary'.
   */

  // Appearance
  @Prop() variant: 'primary' | 'secondary' | 'danger' | 'ghost' = 'primary';
  @Prop() size: 'small' | 'medium' | 'large' = 'medium';

    /**
   * The type of the button.
   * Can be 'button', 'submit', or 'reset'.
   * Defaults to 'button'.
   */
  // Behaviour
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';

    /**
   * Whether the button is disabled.
   * Defaults to false.
   */
  @Prop() disabled: boolean = false;

     /**
   * Whether the button is in loading state.
   * Defaults to false.
   */
  @Prop() loading: boolean = false;

     /**
   * Whether the button is active.
   * Defaults to false.
   */
  @Prop() active: boolean = false;

  // Content
     /**
   * Label for the button.
   */
  @Prop() label?: string;

 /**
   * The name of the icon to render inside the button on the left side.
   * If provided, the button will render an `ui-icon` icon.
   */
  @Prop() iconName?: UIIcon['name'];

   /**
   * The position of the icon to render inside the button.
   * Defaults to 'left'.
   */
  @Prop() iconPosition: 'left' | 'right' = 'left';

  // ARIA
     /**
   * Aria section.
   */
  @Prop() ariaLabel?: string = '';
  @Prop() ariaDescribedBy?: string = '';
  @Prop() ariaControls: string = '';
  @Prop() ariaExpanded?: boolean;
  @Prop() ariaHaspopup?: boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
  @Prop() ariaPressed?: boolean;

  // Events
     /**
   * The click event of the button.
   */
  @Event() buttonClick!: EventEmitter<MouseEvent>;

  private handleClick = (event: MouseEvent) => {
    if (this.disabled || this.loading) return;
    this.buttonClick.emit(event);
  };

  render() {
    const isDisabled = this.disabled || this.loading;

    return (
      <button
        class={{
          'ui-button': true,
          [this.variant]: true,
          [this.size]: true,
          'is-loading': this.loading,
          'active': this.active,
        }}
        type={this.type}
        disabled={isDisabled}
        onClick={this.handleClick}
        aria-busy={this.loading ? 'true' : null}
        aria-label={this.ariaLabel || null}
        aria-describedby={this.ariaDescribedBy || null}
        aria-controls={this.ariaControls || null}
        aria-expanded={this.ariaExpanded}
        aria-haspopup={this.ariaHaspopup}
        aria-pressed={this.ariaPressed ?? this.active}
      >
        {this.loading && (
          <span class="loader" aria-hidden="true" role="status">
            Loading
          </span>
        )}

        {!this.loading && this.iconName && this.iconPosition === 'left' && <ui-icon name={this.iconName} aria-hidden="true" />}

        {this.label && <span class="ui-button__label">{this.label}</span>}

        {!this.loading && this.iconName && this.iconPosition === 'right' && <ui-icon name={this.iconName} aria-hidden="true" />}

        <slot />
      </button>
    );
  }
}

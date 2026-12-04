# ui-button



<!-- Auto Generated Below -->


## Overview

`ui-button` is a component for rendering buttons with different styles and icons.

## Properties

| Property          | Attribute           | Description                                                                                                               | Type                                                                                                                                                                                                   | Default     |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `active`          | `active`            | Whether the button is active. Defaults to false.                                                                          | `boolean`                                                                                                                                                                                              | `false`     |
| `ariaControls`    | `aria-controls`     |                                                                                                                           | `string`                                                                                                                                                                                               | `''`        |
| `ariaDescribedBy` | `aria-described-by` |                                                                                                                           | `string`                                                                                                                                                                                               | `''`        |
| `ariaExpanded`    | `aria-expanded`     |                                                                                                                           | `boolean`                                                                                                                                                                                              | `undefined` |
| `ariaHaspopup`    | `aria-haspopup`     |                                                                                                                           | `"dialog" \| "grid" \| "listbox" \| "menu" \| "tree" \| boolean`                                                                                                                                       | `undefined` |
| `ariaLabel`       | `aria-label`        | Aria section.                                                                                                             | `string`                                                                                                                                                                                               | `''`        |
| `ariaPressed`     | `aria-pressed`      |                                                                                                                           | `boolean`                                                                                                                                                                                              | `undefined` |
| `disabled`        | `disabled`          | Whether the button is disabled. Defaults to false.                                                                        | `boolean`                                                                                                                                                                                              | `false`     |
| `iconName`        | `icon-name`         | The name of the icon to render inside the button on the left side. If provided, the button will render an `ui-icon` icon. | `"add" \| "arrow-left" \| "arrow-right" \| "close" \| "delete" \| "edit" \| "menu" \| "minus" \| "next-double-arrow" \| "notification" \| "previous-double-arrow" \| "search" \| "settings" \| "user"` | `undefined` |
| `iconPosition`    | `icon-position`     | The position of the icon to render inside the button. Defaults to 'left'.                                                 | `"left" \| "right"`                                                                                                                                                                                    | `'left'`    |
| `label`           | `label`             | Label for the button.                                                                                                     | `string`                                                                                                                                                                                               | `undefined` |
| `loading`         | `loading`           | Whether the button is in loading state. Defaults to false.                                                                | `boolean`                                                                                                                                                                                              | `false`     |
| `size`            | `size`              |                                                                                                                           | `"large" \| "medium" \| "small"`                                                                                                                                                                       | `'medium'`  |
| `type`            | `type`              | The type of the button. Can be 'button', 'submit', or 'reset'. Defaults to 'button'.                                      | `"button" \| "reset" \| "submit"`                                                                                                                                                                      | `'button'`  |
| `variant`         | `variant`           | The variant of the button. Can be 'primary', 'secondary', or 'tertiary'. Defaults to 'primary'.                           | `"danger" \| "ghost" \| "primary" \| "secondary"`                                                                                                                                                      | `'primary'` |


## Events

| Event         | Description                    | Type                      |
| ------------- | ------------------------------ | ------------------------- |
| `buttonClick` | The click event of the button. | `CustomEvent<MouseEvent>` |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [ui-sidebar](../ui-sidebar)
 - [ui-table](../ui-table)

### Depends on

- [ui-icon](../ui-icon)

### Graph
```mermaid
graph TD;
  ui-button --> ui-icon
  ui-sidebar --> ui-button
  ui-table --> ui-button
  style ui-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*

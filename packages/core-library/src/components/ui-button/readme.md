# ui-button



<!-- Auto Generated Below -->


## Properties

| Property          | Attribute           | Description | Type                                                                                                                                                                                                   | Default     |
| ----------------- | ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- |
| `active`          | `active`            |             | `boolean`                                                                                                                                                                                              | `false`     |
| `ariaControls`    | `aria-controls`     |             | `string`                                                                                                                                                                                               | `''`        |
| `ariaDescribedBy` | `aria-described-by` |             | `string`                                                                                                                                                                                               | `''`        |
| `ariaExpanded`    | `aria-expanded`     |             | `boolean`                                                                                                                                                                                              | `undefined` |
| `ariaHaspopup`    | `aria-haspopup`     |             | `"dialog" \| "grid" \| "listbox" \| "menu" \| "tree" \| boolean`                                                                                                                                       | `undefined` |
| `ariaLabel`       | `aria-label`        |             | `string`                                                                                                                                                                                               | `''`        |
| `ariaPressed`     | `aria-pressed`      |             | `boolean`                                                                                                                                                                                              | `undefined` |
| `disabled`        | `disabled`          |             | `boolean`                                                                                                                                                                                              | `false`     |
| `iconName`        | `icon-name`         |             | `"add" \| "arrow-left" \| "arrow-right" \| "close" \| "delete" \| "edit" \| "menu" \| "minus" \| "next-double-arrow" \| "notification" \| "previous-double-arrow" \| "search" \| "settings" \| "user"` | `undefined` |
| `iconPosition`    | `icon-position`     |             | `"left" \| "right"`                                                                                                                                                                                    | `'left'`    |
| `label`           | `label`             |             | `string`                                                                                                                                                                                               | `undefined` |
| `loading`         | `loading`           |             | `boolean`                                                                                                                                                                                              | `false`     |
| `size`            | `size`              |             | `"large" \| "medium" \| "small"`                                                                                                                                                                       | `'medium'`  |
| `type`            | `type`              |             | `"button" \| "reset" \| "submit"`                                                                                                                                                                      | `'button'`  |
| `variant`         | `variant`           |             | `"danger" \| "ghost" \| "primary" \| "secondary"`                                                                                                                                                      | `'primary'` |


## Events

| Event         | Description | Type                      |
| ------------- | ----------- | ------------------------- |
| `buttonClick` |             | `CustomEvent<MouseEvent>` |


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

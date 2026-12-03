# ui-modal



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type      | Default     |
| -------------- | --------------- | ----------- | --------- | ----------- |
| `closable`     | `closable`      |             | `boolean` | `true`      |
| `hasFooter`    | `has-footer`    |             | `boolean` | `false`     |
| `headerTitle`  | `header-title`  |             | `string`  | `undefined` |
| `height`       | `height`        |             | `string`  | `undefined` |
| `open`         | `open`          |             | `boolean` | `false`     |
| `outsideClick` | `outside-click` |             | `boolean` | `true`      |
| `width`        | `width`         |             | `string`  | `undefined` |


## Events

| Event        | Description | Type                   |
| ------------ | ----------- | ---------------------- |
| `close`      |             | `CustomEvent<void>`    |
| `openChange` |             | `CustomEvent<boolean>` |


## Methods

### `closeModal() => Promise<void>`



#### Returns

Type: `Promise<void>`



### `openModal() => Promise<void>`



#### Returns

Type: `Promise<void>`




## Slots

| Slot       | Description      |
| ---------- | ---------------- |
|            | The default slot |
| `"footer"` |                  |


## Dependencies

### Depends on

- [ui-typography](../ui-typograghy)

### Graph
```mermaid
graph TD;
  ui-modal --> ui-typography
  style ui-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*

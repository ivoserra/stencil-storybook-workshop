# Stencil + Storybook Workshop

A learning project following a Udemy workshop focused on building reusable Web Components with Stencil and documenting them with Storybook.

## Topics

- Stencil Web Components
- Storybook integration
- Component development and documentation
- Icon integration
- Tooltips and UI interactions
- React and Angular integration (future exploration)


## ARIA test accessability
Testing accessibility features and ARIA attributes to ensure components follow accessibility best practices.

# tests

### Testing Individual Components

You can run tests for a specific component by passing its test file path.

Example: `ui-tab`

**Jest (Stencil Unit Tests)**

```bash
# Run all ui-tab Jest tests
npm run test:jest -- src/components/ui-tab/test/ui-tab.spec.ts

# Run in watch mode
npm run test:jest:watch -- src/components/ui-tab/test/ui-tab.spec.ts
```

**Vitest (Unit Tests)**

```bash
# Run all ui-tab Vitest tests
npm run test:vitest -- src/components/ui-tab/test/ui-tab.unit.test.ts

# Run in watch mode
npm run test:vitest:watch -- src/components/ui-tab/test/ui-tab.unit.test.ts
```

**Playwright (End-to-End Tests)**

```bash
# Run ui-tab E2E tests (headless)
npm run test:e2e -- src/components/ui-tab/test/ui-tab.e2e.ts

# Run with a visible browser
npm run test:e2e:headed -- src/components/ui-tab/test/ui-tab.e2e.ts

# Run in Playwright UI mode
npm run test:e2e:ui -- src/components/ui-tab/test/ui-tab.e2e.ts

# Update screenshot snapshots
npm run test:e2e:update-snapshots -- src/components/ui-tab/test/ui-tab.e2e.ts
```

**Test file naming conventions:**

| Framework | Example filename |
|---|---|
| Jest | `ui-tab.spec.ts` |
| Vitest | `ui-tab.unit.test.ts` |
| Playwright | `ui-tab.e2e.ts` |

**Note:** Adjust the paths if your test files use a different naming convention. Screenshot snapshots are optional and only needed when using `toHaveScreenshot()`.


## Purpose


Explore component architecture, reusable UI patterns, and cross-framework compatibility.

## Divergence from Workshop Repo

Code base started from the workshop repo but eventually diverged to explore more advanced topics and custom implementations -> this you will not find in the original workshop repo.



## Resources

Github Workshop Codebase: https://github.com/mathvaillant/stencil-ui/tree/main

StencilJS official docs: https://stenciljs.com/docs/introduction

Playwright: https://playwright.dev/

Storybook Web Components: https://storybook.js.org/docs/get-started/frameworks/web-components-vite
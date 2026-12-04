import { defineVitestConfig } from '@stencil/vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { stencilVitestPlugin } from '@stencil/vitest/plugin';

export default defineVitestConfig({
  stencilConfig: './stencil.config.ts',

  test: {
    projects: [
      // Unit tests - stencil environment for component logic
      {
        plugins: [stencilVitestPlugin()],
        test: {
          name: 'unit',
          globals: true,
          include: ['src/**/*.unit.test.{ts,tsx}'],
          environment: 'stencil',
          setupFiles: [],
        },
      },
      // Component browser tests - real browser via Playwright
      {
        test: {
          name: 'browser',
          globals: true,
          include: ['src/**/*.cmp.test.{ts,tsx}'],
          setupFiles: ['./vitest-setup.ts'],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});

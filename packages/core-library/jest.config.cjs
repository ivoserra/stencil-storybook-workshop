const { createJestStencilPreset } = require('jest-stencil-runner/preset');

module.exports = createJestStencilPreset({
  rootDir: __dirname,
  testMatch: ['<rootDir>/src/**/*.spec.ts?(x)'],
  transformIgnorePatterns: ['/node_modules/(?!uuid/)', '\\.pnp\\.[^\\/]+$'],
  setupFiles: ['<rootDir>/jest-stencil-compat.cjs'],
});

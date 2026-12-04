const testing = require('@stencil/core/internal/testing');

if (testing.modeResolutionChain === undefined) {
  Object.defineProperty(testing, 'modeResolutionChain', {
    configurable: true,
    enumerable: true,
    writable: true,
    value: [],
  });
}

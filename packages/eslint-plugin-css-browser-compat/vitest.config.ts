import path from 'node:path';

import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@3846masa/css-browser-compat': path.resolve(import.meta.dirname, '../core/src/index.ts'),
      '~': path.resolve(import.meta.dirname, '../core/src'),
    },
  },
  test: {
    include: ['**/*.spec.ts'],
    isolate: false,
  },
});

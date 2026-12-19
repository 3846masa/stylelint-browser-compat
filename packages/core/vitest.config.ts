import path from 'node:path';

import { defineProject } from 'vitest/config';

export default defineProject({
  resolve: {
    alias: [
      { find: '~/test_utils', replacement: path.resolve(import.meta.dirname, 'tests/test_utils') },
      { find: '~', replacement: path.resolve(import.meta.dirname, 'src') },
    ],
  },
  test: {
    exclude: ['**/node_modules/**', '**/*.skip.spec.ts'],
    include: ['**/*.spec.ts'],
    // Tests must not rely on module-level mutable state; this keeps the
    // 4,000+ spec files fast.
    isolate: false,
  },
});

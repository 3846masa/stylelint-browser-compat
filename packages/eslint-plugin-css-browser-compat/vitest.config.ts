import path from 'node:path';

import { defineConfig } from 'vitest/config';

const eslintVersions = ['9', '9.6.0'];

const alias = {
  '@3846masa/css-browser-compat': path.resolve(import.meta.dirname, '../core/src/index.ts'),
  '~': path.resolve(import.meta.dirname, '../core/src'),
};

export default defineConfig({
  test: {
    include: ['**/*.spec.ts'],
    isolate: false,
    projects: [
      {
        extends: true,
        resolve: { alias },
        test: { name: 'eslint' },
      },
      ...eslintVersions.map((version) => ({
        extends: true,
        resolve: { alias: { ...alias, eslint: `eslint__v${version}` } },
        test: { name: `eslint-${version}` },
      })),
    ],
  },
});

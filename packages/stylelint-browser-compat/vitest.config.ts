import path from 'node:path';

import { defineConfig } from 'vitest/config';

const alias = {
  '@3846masa/css-browser-compat': path.resolve(import.meta.dirname, '../core/src/index.ts'),
  '~': path.resolve(import.meta.dirname, '../core/src'),
};

const stylelintVersions = ['14', '14.16.0', '15', '16', '17'];

export default defineConfig({
  test: {
    include: ['**/*.spec.ts'],
    isolate: false,
    projects: [
      {
        extends: true,
        resolve: { alias },
        test: { name: 'stylelint' },
      },
      ...stylelintVersions.map((version) => ({
        extends: true,
        resolve: { alias: { ...alias, stylelint: `stylelint__v${version}` } },
        test: { name: `stylelint-${version}` },
      })),
    ],
  },
});

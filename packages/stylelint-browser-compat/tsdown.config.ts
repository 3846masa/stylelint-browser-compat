import { defineConfig } from 'tsdown';

export default defineConfig({
  clean: true,
  deps: {
    neverBundle: ['@3846masa/css-browser-compat'],
  },
  dts: { tsconfig: 'tsconfig.build.json' },
  entry: ['src/index.ts'],
  format: 'esm',
  outDir: 'lib',
  outExtensions: () => ({ dts: '.d.ts', js: '.js' }),
  platform: 'node',
  sourcemap: true,
  target: 'node22',
});

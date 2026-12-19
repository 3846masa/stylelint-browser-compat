import { defineConfig } from 'tsdown';

export default defineConfig({
  alias: {
    '~': './src',
  },
  clean: true,
  dts: { tsconfig: 'tsconfig.build.json' },
  entry: ['src/index.ts'],
  format: 'esm',
  outDir: 'lib',
  outExtensions: () => ({ dts: '.d.ts', js: '.js' }),
  platform: 'node',
  sourcemap: true,
  target: 'node22',
});

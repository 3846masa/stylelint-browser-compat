import { configs as sharedConfigs } from '@3846masa/configs/eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    ignores: ['**/lib/', '**/node_modules/'],
  },
  ...sharedConfigs,
  {
    settings: {
      'import-x/resolver': {
        typescript: {
          conditionNames: ['node', 'require', 'import', 'default'],
          project: ['tsconfig.json'],
        },
      },
    },
  },
];

# @3846masa/css-browser-compat

![@3846masa/css-browser-compat](docs/assets/ogp.png)

[![github sponsors](https://flat.badgen.net/badge/GitHub%20Sponsors/Support%20me%20%E2%9D%A4/ff69b4?icon=github)](https://github.com/sponsors/3846masa)
[![npm](https://flat.badgen.net/npm/v/stylelint-browser-compat)](https://www.npmjs.com/package/stylelint-browser-compat)
[![license](https://flat.badgen.net/badge/license/MIT/blue)](LICENSE)

Yet another CSS compatibility checker for stylelint and @eslint/css.

The document tree is walked and each syntax construct (selectors, at-rule preludes, declarations and values) is analysed against [@mdn/browser-compat-data](https://github.com/mdn/browser-compat-data) by linter-independent logic. Thin adapters expose the same detection to stylelint and to `@eslint/css`.

> [!NOTE]
> This project was built entirely by a coding agent. USE AT YOUR OWN RISK.

## Packages

| Package                                                                         | Description                                                    |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| [`@3846masa/css-browser-compat`](packages/core)                                 | Linter-independent CSS feature detection                       |
| [`stylelint-browser-compat`](packages/stylelint-browser-compat)                 | [stylelint](https://stylelint.io/) plugin                      |
| [`eslint-plugin-css-browser-compat`](packages/eslint-plugin-css-browser-compat) | [@eslint/css](https://github.com/eslint/css) plugin for ESLint |

## Quick start

### stylelint

```bash
$ npm install --dev stylelint stylelint-browser-compat @eslint/css-tree
```

```js
export default {
  plugins: ['stylelint-browser-compat'],
  rules: {
    'plugin/browser-compat': [
      true,
      {
        browserslist: ['last 2 versions'],
      },
    ],
  },
};
```

### @eslint/css

```bash
$ npm install --dev eslint @eslint/css eslint-plugin-css-browser-compat
```

```js
// eslint.config.js
import css from '@eslint/css';
import cssCompat from 'eslint-plugin-css-browser-compat';

export default [
  {
    files: ['**/*.css'],
    language: 'css/css',
    plugins: {
      css,
      'css-compat': cssCompat,
    },
    rules: {
      'css-compat/browser-compat': [
        'error',
        {
          browserslist: ['last 2 versions'],
        },
      ],
    },
  },
];
```

## Options

Both adapters accept the same options.

- `browserslist` (string or array, optional)
  - Accepts [browserslist queries](https://github.com/browserslist/browserslist#queries) for target browsers.
  - When the linter provides a filename, browserslist resolves its configuration relative to the linted file; otherwise it uses the default query.
- `allow.features` (array, optional)
  - Accepts an array of feature ids to allow. Matching is exact, so allowing `at-rules.supports` does not allow `at-rules.supports.font-tech`.
  - Feature ids are from [@mdn/browser-compat-data](https://github.com/mdn/browser-compat-data).
    - For example, if you want to use `@supports` at-rules, pass `at-rules.supports`.
  - Use this to allow specific features; use `allow.partialImplementation` to allow every partial implementation.
- `allow.flagged` (boolean, optional)
  - Allows features that are available when the browser's feature flags is enabled.
  - `false` by default.
- `allow.partialImplementation` (boolean, optional)
  - Allows features that are partial implementations.
  - When disabled, a target that only partially implements a feature is reported as partially supported, with the notes from [@mdn/browser-compat-data](https://github.com/mdn/browser-compat-data).
  - `false` by default.
- `allow.prefix` (boolean, optional)
  - Allows vendor-prefixed syntax (properties, functions, pseudo-elements, media features, at-rules) and prefixed compat data entries.
  - `true` by default.

## Contributing

We are not accepting pull requests from outside contributors at this time. If you find a bug or have a feature request, please report it through [GitHub Issues](https://github.com/3846masa/css-browser-compat/issues) - we appreciate the report.

## License

[MIT (c) 3846masa](https://3846masa.mit-license.org/)

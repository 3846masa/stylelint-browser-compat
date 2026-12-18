# stylelint-browser-compat

![stylelint-browser-compat](./docs/assets/ogp.png)

[![github sponsors](https://flat.badgen.net/badge/GitHub%20Sponsors/Support%20me%20%E2%9D%A4/ff69b4?icon=github)](https://github.com/sponsors/3846masa)
[![npm](https://flat.badgen.net/npm/v/stylelint-browser-compat)](https://www.npmjs.com/package/stylelint-browser-compat)
[![license](https://flat.badgen.net/badge/license/MIT/blue)](./LICENSE)

Yet another stylelint rule to detect compatibility of CSS features.

This plugin checks whether the CSS you write is supported by the browsers you target. It uses [@mdn/browser-compat-data](https://github.com/mdn/browser-compat-data) to detect browser support.

> [!NOTE]
> This project was built entirely by a coding agent. USE AT YOUR OWN RISK.

## Install

```bash
$ npm install --dev stylelint stylelint-browser-compat @eslint/css-tree
```

## Usage

```js
export default {
  plugins: ['stylelint-browser-compat'],
  rules: {
    'plugin/browser-compat': [
      true,
      {
        allow: {
          features: ['at-rules.supports'],
          flagged: false,
          partialImplementation: false,
          prefix: true,
        },
        browserslist: ['last 2 versions'],
      },
    ],
  },
};
```

The rule name is `plugin/browser-compat`.

## Options

- `browserslist` (string or array, optional)
  - Accepts [browserslist queries](https://github.com/browserslist/browserslist#queries) for target browsers.
  - When stylelint provides the linted file's path, browserslist resolves its configuration relative to that file; otherwise it uses the default query.
- `allow.features` (array, optional)
  - Accepts an array of features to allow.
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
  - Allows features with vendor prefix.
  - `true` by default.

## Limitations

See [LIMITATIONS.md](./LIMITATIONS.md).

## Related packages

- [`@3846masa/css-browser-compat`](../core) - the shared detection logic
- [`eslint-plugin-css-browser-compat`](../eslint-plugin-css-browser-compat) - the `@eslint/css` adapter

## License

[MIT (c) 3846masa](https://3846masa.mit-license.org/)

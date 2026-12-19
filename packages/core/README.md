# @3846masa/css-browser-compat

![@3846masa/css-browser-compat](./docs/assets/ogp.png)

[![github sponsors](https://flat.badgen.net/badge/GitHub%20Sponsors/Support%20me%20%E2%9D%A4/ff69b4?icon=github)](https://github.com/sponsors/3846masa)
[![npm](https://flat.badgen.net/npm/v/@3846masa/css-browser-compat)](https://www.npmjs.com/package/@3846masa/css-browser-compat)
[![license](https://flat.badgen.net/badge/license/MIT/blue)](./LICENSE)

Yet another CSS compatibility checker, shared by the stylelint and ESLint adapters.

> [!NOTE]
> This project was built entirely by a coding agent. USE AT YOUR OWN RISK.

The package consumes a [CSSTree](https://github.com/csstree/csstree)-compatible AST (from [`@eslint/css-tree`](https://github.com/eslint/csstree), which is also what `@eslint/css` provides) and checks it against [@mdn/browser-compat-data](https://github.com/mdn/browser-compat-data). It does not depend on any linter.

## Install

```bash
$ npm install @3846masa/css-browser-compat @eslint/css-tree
```

## Usage

```ts
import * as csstree from '@eslint/css-tree';
import { createLocator, lint, messages } from '@3846masa/css-browser-compat';

const code = '#id {\n  transform: rotate(45deg);\n}\n';
const ast = csstree.parse(code, { positions: true }) as csstree.StyleSheet;

const diagnostics = lint(code, ast, {
  browserslist: 'ie 8',
});

const locator = createLocator(code);
for (const diagnostic of diagnostics) {
  const start = locator.toPosition(diagnostic.start);
  const end = locator.toPosition(diagnostic.end);
  console.log(`${start.line}:${start.column + 1}`, diagnostic.message, `(${diagnostic.featureId})`);
}
```

## API

### `lint(code, ast, options?, context?)`

Returns `Diagnostic[]`.

- `code` (`string`) - the source text the AST was parsed from.
- `ast` (`StyleSheetLike`) - a CSSTree-compatible stylesheet parsed with positions (e.g. by `@eslint/css-tree`, or the AST from `@eslint/css`).
- `options` - the same options as the adapters (`browserslist`, `allow.features`, `allow.flagged`, `allow.partialImplementation`, `allow.prefix`).
- `context.filename` (`string`, optional) - used by browserslist to resolve configuration relative to the file.

It throws a `CompatError` (with a `code` such as `INVALID_AST`, `INVALID_OPTIONS`, `BROWSERSLIST`, `NO_TARGETS` or `TOO_DEEP`) for expected input errors, including a browserslist query that cannot be resolved.

### `Diagnostic`

| Field           | Type     | Description                                                         |
| --------------- | -------- | ------------------------------------------------------------------- |
| `start` / `end` | `number` | Source offsets of the reported feature                              |
| `featureId`     | `string` | `@mdn/browser-compat-data` identifier (e.g. `properties.transform`) |
| `message`       | `string` | Human-readable message                                              |

### `createLocator(code)`

Converts source offsets to `{ line, column }` positions (`line` is 1-based, `column` is 0-based).

### `validateOptions(input)`

Validates the shared options. Returns `{ success: true, data }` or `{ success: false, error }`. Adapters use it to validate their configuration without depending on the validation library.

### `ruleOptionsJsonSchema`

The same options as a JSON Schema, for linters that validate configuration themselves (e.g. ESLint's `meta.schema`).

### `messages`

The message builders used by the diagnostics.

## Architecture

- `src/at-rules`, `src/properties`, `src/selectors` and `src/types` contain the feature collectors. They receive linter-independent AST views and return features with source offsets.
- `src/core.ts` turns collected features into diagnostics.
- Tests live next to the feature tree under `tests` and run with [Vitest](https://vitest.dev/) against the core, without starting a linter. The AST is parsed with `@eslint/css-tree`, the same parser the adapters use.

See [LIMITATIONS.md](./LIMITATIONS.md) for what can and cannot be detected from CSS syntax.

## License

[MIT (c) 3846masa](https://3846masa.mit-license.org/)

# Limitations

This package is a thin [`@eslint/css`](https://github.com/eslint/css) adapter around [`@3846masa/css-browser-compat`](https://github.com/3846masa/css-browser-compat/tree/next/packages/core). The detection limitations - which CSS features can and cannot be inferred from syntax - are documented in the core package:

- [packages/core/LIMITATIONS.md](https://github.com/3846masa/css-browser-compat/blob/next/packages/core/LIMITATIONS.md)

## Adapter-specific limitations

- Only CSS syntax is analyzed. DOM state, runtime layout, and browser internals are not visible.
- The rule runs once on the `StyleSheet` node and reports every diagnostic at that point. CSS parse errors are reported by ESLint itself; if the core throws, ESLint reports it as a rule error.
- Options are validated by ESLint's `meta.schema` (generated from the core zod schema) and again with the core schema at runtime. Invalid options raise an error instead of being ignored.
- The browserslist configuration is resolved from `context.filename`.
- No fixer is provided.

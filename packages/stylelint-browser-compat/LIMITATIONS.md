# Limitations

This package is a thin stylelint adapter around [`@3846masa/css-browser-compat`](https://github.com/3846masa/css-browser-compat/tree/next/packages/core). The detection limitations - which CSS features can and cannot be inferred from syntax - are documented in the core package:

- [packages/core/LIMITATIONS.md](https://github.com/3846masa/css-browser-compat/blob/next/packages/core/LIMITATIONS.md)

## Adapter-specific limitations

- Only CSS syntax is analyzed. DOM state, runtime layout, and browser internals are not visible.
- Diagnostics are reported against the parsed PostCSS root, but detection re-parses the CSS text with `@eslint/css-tree`. The PostCSS AST produced by stylelint's custom syntax is not used for detection, so non-standard syntaxes (e.g. SCSS) are only analyzed when `@eslint/css-tree` can recover from them. Standard CSS nesting is supported.
- Options are validated with the core zod schema. Invalid options are reported by stylelint's option validation.
- The browserslist configuration is resolved from the linted file's path when stylelint provides it; otherwise browserslist uses its default query.
- Expected input errors from core (invalid AST, no supported browser targets, nesting limit) are reported as file-level warnings instead of aborting the run.
- No autofix is provided.

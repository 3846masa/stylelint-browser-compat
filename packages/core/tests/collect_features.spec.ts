import * as csstree from '@eslint/css-tree';
import { describe, expect, expectTypeOf, test } from 'vitest';

import { lint } from '~/core';
import type { StyleSheetLike } from '~/core';
import { parseAst } from '~/test_utils';

function featureIds(code: string, browserslist: string): string[] {
  const diagnostics = lint(code, parseAst(code) as csstree.StyleSheet, { browserslist });
  return diagnostics.map((diagnostic) => diagnostic.featureId);
}

test('accepts the parser AST', () => {
  expectTypeOf<csstree.StyleSheet>().toExtend<StyleSheetLike>();
});

describe('at-rule traversal', () => {
  const nested = '#id { transform: rotate(45deg); }';

  test.each([
    ['@layer', `@layer base { ${nested} }`],
    ['@supports', `@supports (display: grid) { ${nested} }`],
    ['@container', `@container (min-width: 1px) { ${nested} }`],
    ['@scope', `@scope (#id) { ${nested} }`],
    ['@starting-style', `@starting-style { ${nested} }`],
  ])('checks declarations inside %s', (_name, code) => {
    expect(featureIds(code, 'ie 8')).toContain('properties.transform');
  });

  test('checks declarations inside keyframes', () => {
    expect(featureIds('@keyframes x { from { transform: rotate(45deg); } }', 'ie 8')).toContain('properties.transform');
  });

  test('checks rules inside unknown at-rules', () => {
    expect(featureIds('@foo { a { transform: rotate(1deg); } }', 'ie 8')).toContain('properties.transform');
    expect(featureIds('@unknown x { #a { transform: rotate(1deg); } }', 'ie 8')).toContain('properties.transform');
  });

  test('keeps the media depth across a nested rule', () => {
    const code = '@media screen { #id { @media (min-width: 1px) { } } }';
    expect(featureIds(code, 'ie 11')).toContain('at-rules.media.nested-queries');
  });

  test('rejects a browserslist query with no supported targets', () => {
    for (const query of ['op_mini all', 'node 20']) {
      expect(() => lint('#id { }', parseAst('#id { }') as csstree.StyleSheet, { browserslist: query })).toThrow(
        /No supported browser targets/,
      );
    }
  });

  test('requires an AST parsed with positions', () => {
    const code = '#id { color: red; }';
    const ast = csstree.parse(code) as csstree.StyleSheet;
    expect(() => lint(code, ast, { browserslist: 'ie 8' })).toThrow(/positions/);
  });

  test('rejects an AST that does not match the code', () => {
    const ast = parseAst('#id { color: red; }') as csstree.StyleSheet;
    expect(() => lint('#id { }', ast, { browserslist: 'ie 8' })).toThrow(/positions/);
  });

  test('rejects excessively deep nesting', () => {
    const depth = 300;
    const code = `${'@media screen {'.repeat(depth)}#id { color: red; }${'}'.repeat(depth)}`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
  });

  test('rejects excessively deep values', () => {
    const depth = 300;
    const code = `#id { width: ${'calc('.repeat(depth)}1px${')'.repeat(depth)}; }`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
  });

  test('rejects excessively deep values before regenerating them', () => {
    const depth = 2000;
    const code = `#id { width: ${'calc('.repeat(depth)}1px${')'.repeat(depth)}; }`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
  });

  test('rejects excessively deep at-rule preludes', () => {
    const depth = 1000;
    const nestedCalc = `@supports (width: ${'calc('.repeat(300)}1px${')'.repeat(300)}) { }`;
    for (const code of [
      `@supports ${'not ('.repeat(depth)}display: grid${')'.repeat(depth)} { }`,
      `@container ${'not ('.repeat(depth)}width > 1px${')'.repeat(depth)} { }`,
      nestedCalc,
    ]) {
      expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
    }
  });

  test('rejects excessively deep selectors', () => {
    const depth = 300;
    const code = `${':is('.repeat(depth)}a${')'.repeat(depth)} { }`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
  });

  test('rejects excessively deep raw selectors', () => {
    const depth = 4000;
    const code = `${':is('.repeat(depth)}a${')'.repeat(depth)} { }`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).toThrow(/nested/);
  });
});

describe('source offsets', () => {
  test.each([
    '#id{transform:rotate(45deg)}',
    '#id {\n\ttransform : rotate( 45deg ) ;\n}',
    '#id/* c */{/* x */transform:rotate(45deg)}',
  ])('point at the feature even with whitespace and comments (%s)', (code) => {
    const diagnostics = lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' });
    const transform = diagnostics.find((diagnostic) => diagnostic.featureId === 'properties.transform');
    if (transform == null) throw new Error('expected a properties.transform diagnostic');
    expect(code.slice(transform.start, transform.end)).toBe('transform');
  });

  test('keeps offsets for non-ASCII property names', () => {
    const code = 'a { İN: 1deg; }';
    const diagnostics = lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' });
    const deg = diagnostics.find((diagnostic) => diagnostic.featureId === 'types.angle.deg');
    if (deg == null) throw new Error('expected a types.angle.deg diagnostic');
    expect(code.slice(deg.start, deg.end)).toBe('deg');
  });
});

describe('case-insensitive CSS names', () => {
  test('normalises property names, function names and units', () => {
    const ids = featureIds('#id { TRANSFORM: ROTATE(45DEG); }', 'ie 8');
    expect(ids).toContain('properties.transform');
    expect(ids).toContain('types.transform-function.rotate');
    expect(ids).toContain('types.angle.deg');
  });

  test('normalises at-rule names', () => {
    const ids = featureIds('@MEDIA (min-width: 1px) { #id { transform: rotate(45deg); } }', 'ie 8');
    expect(ids).toContain('at-rules.media.width');
    expect(ids).toContain('properties.transform');
  });

  test('normalises pseudo names', () => {
    expect(featureIds(':IS(a) { }', 'chrome 87')).toContain('selectors.is');
  });

  test('does not analyse the contents of custom properties', () => {
    expect(featureIds('#id { --x: rotate(45deg); }', 'ie 8')).not.toContain('types.transform-function.rotate');
  });

  test('does not treat identifiers in free-form properties as value types', () => {
    for (const code of [
      '#id { transition-property: color; }',
      '#id { animation-name: color; }',
      '#id { will-change: color; }',
      '#id { font-family: color; }',
      '#id { grid-area: color; }',
      '#id { container-name: color; }',
      '#id { view-transition-name: color; }',
    ]) {
      expect(featureIds(code, 'chrome 30')).not.toContain('types.blend-mode');
    }
  });

  test('treats uppercase anchor tags like anchor tags', () => {
    expect(featureIds('A:active { }', 'ie 7')).not.toContain('selectors.active.non_a_elements');
    expect(featureIds('div:active { }', 'ie 7')).toContain('selectors.active.non_a_elements');

    expect(featureIds('A:hover { }', 'ie 6')).not.toContain('selectors.hover.all_elements');
    expect(featureIds('DIV:hover { }', 'ie 6')).toContain('selectors.hover.all_elements');
  });

  test('reads :lang() and [lang] case-insensitively', () => {
    expect(featureIds('#id:LANG(lt) { hyphens: auto; }', 'ie 8')).toContain('properties.hyphens.language_lithuanian');
    expect(featureIds('#id[LANG=lt] { hyphens: auto; }', 'ie 8')).toContain('properties.hyphens.language_lithuanian');
  });

  test('does not read :lang() from attribute values', () => {
    expect(featureIds('[data-x=":lang(tr)"] { hyphens: auto; }', 'ie 8')).not.toContain(
      'properties.hyphens.language_turkish',
    );
    expect(featureIds('#id:lang(tr) { hyphens: auto; }', 'ie 8')).toContain('properties.hyphens.language_turkish');
  });

  test('normalises tag names in selector context collectors', () => {
    expect(featureIds('FORM:invalid { }', 'ie 8')).toContain('selectors.invalid.form');
  });
});

describe('large inputs', () => {
  test('does not overflow the stack when appending many features', () => {
    const code = `@media screen {\n${'#a { transform: rotate(45deg); }\n'.repeat(60_000)}}`;
    expect(() => lint(code, parseAst(code) as csstree.StyleSheet, { browserslist: 'ie 8' })).not.toThrow();
  }, 20_000);
});

describe('context isolation', () => {
  test('does not inherit transition-property into nested rules', () => {
    expect(
      featureIds('#a { transition-property: display; } #b { transition-behavior: allow-discrete; }', 'ie 11'),
    ).not.toContain('properties.transition-behavior.transitionable_display');
    expect(featureIds('#a { transition-property: display; transition-behavior: allow-discrete; }', 'ie 11')).toContain(
      'properties.transition-behavior.transitionable_display',
    );
  });

  test('does not inherit multicol into nested rules', () => {
    const id = 'properties.break-inside.multicol_context.avoid-column';
    expect(featureIds('#a { column-count: inherit; break-inside: avoid-column; }', 'chrome 30')).not.toContain(id);
    expect(featureIds('#a { column-count: 2; break-inside: avoid-column; }', 'chrome 30')).toContain(id);
  });

  test('does not inherit display into nested rules', () => {
    expect(featureIds('#a { display: grid; } #b { gap: 1px; }', 'edge 12')).not.toContain(
      'properties.gap.grid_context',
    );
    expect(featureIds('#a { display: grid; gap: 1px; }', 'edge 12')).toContain('properties.gap.grid_context');
  });

  test('ignores tags inside functional pseudo-class arguments', () => {
    expect(featureIds('div:has(svg) { clip-path: circle(1px); }', 'ie 8')).not.toContain(
      'properties.clip-path.svg_elements',
    );
    expect(featureIds('svg path { clip-path: circle(1px); }', 'ie 8')).toContain('properties.clip-path.svg_elements');
  });

  test('uses only the subject tag for block-level checks', () => {
    expect(featureIds('div .child { resize: both; }', 'android 4.4')).not.toContain(
      'properties.resize.block_level_support',
    );
    expect(featureIds('div { resize: both; }', 'android 4.4')).toContain('properties.resize.block_level_support');
  });
});

describe('allow.prefix', () => {
  const disallowed = '#id { -webkit-transform: rotate(45deg); }';

  function messages(code: string, options: unknown): string[] {
    const diagnostics = lint(code, parseAst(code) as csstree.StyleSheet, options);
    return diagnostics.map((diagnostic) => diagnostic.message);
  }

  test('reports prefixed properties when prefix is disallowed', () => {
    const result = messages(disallowed, { allow: { prefix: false }, browserslist: 'ie 8' });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('accepts prefixed properties by default', () => {
    const result = messages(disallowed, { browserslist: 'ie 8' });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(false);
  });

  test('reports prefixed functions', () => {
    const result = messages('#id { background: -webkit-linear-gradient(red, blue); }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('reports prefixed media features', () => {
    const result = messages('@media (-webkit-min-device-pixel-ratio: 2) { }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('reports prefixed properties that exist in BCD under their prefixed name', () => {
    const result = messages('#id { -webkit-text-fill-color: red; }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('reports prefixed pseudo-elements that exist in BCD under their prefixed name', () => {
    const result = messages('::-webkit-scrollbar { }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('reports prefixed functions that exist in BCD under their prefixed name', () => {
    const result = messages('#id { background-image: -moz-image-rect(url(x), 0, 0, 0, 0); }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });

  test('reports prefixed at-rules', () => {
    const result = messages('@-webkit-keyframes x { from { color: red; } }', {
      allow: { prefix: false },
      browserslist: 'ie 8',
    });
    expect(result.some((message) => message.includes('vendor prefix'))).toBe(true);
  });
});

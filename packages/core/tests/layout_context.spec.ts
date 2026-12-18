import { describe, expect, test } from 'vitest';

import { lint } from '~/core';
import type { StyleSheetLike } from '~/core';
import { parseAst } from '~/test_utils';

const options = { browserslist: 'chrome 51' };

function featureIds(code: string): string[] {
  return lint(code, parseAst(code) as StyleSheetLike, options).map((diagnostic) => diagnostic.featureId);
}

// Reproduction from the 2.0.0-alpha.4 report.
const aCss = `
.a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  row-gap: 8px;
  column-gap: 8px;
}
.b {
  display: flex;
  align-items: stretch;
}
.c {
  align-items: center;
}
`;

const bCss = `
.flex { display: flex; align-items: stretch; justify-content: space-between; }
.inline-flex { display: inline-flex; align-items: stretch; justify-content: space-between; }
.grid { display: grid; align-items: stretch; justify-content: space-between; }
.none { align-items: stretch; justify-content: space-between; }
`;

describe('layout context detection', () => {
  test('detects context-dependent features from the display declaration', () => {
    const ids = featureIds(aCss);
    expect(ids).toContain('properties.align-items.context_flex');
    expect(ids).toContain('properties.justify-content.context_flex');
    expect(ids).toContain('properties.row-gap.flex_context');
    expect(ids).toContain('properties.column-gap.flex_context');
  });

  test('does not assume a layout context without display', () => {
    const ids = featureIds('.c { align-items: center; }');
    expect(ids).not.toContain('properties.align-items.context_flex');
    expect(ids).not.toContain('properties.align-items.context_grid');
  });

  test('uses the flex override outside a grid context', () => {
    // BCD has one entry per value keyword, often at the grid version. The
    // override table holds the flex versions for the known flex values.
    const declarations = 'align-items: stretch; justify-content: space-between;';
    const grid = featureIds(`#id { display: grid; ${declarations} }`);
    expect(grid).toContain('properties.align-items.stretch');
    expect(grid).toContain('properties.justify-content.space-between');

    for (const display of ['flex', 'inline-flex', null]) {
      const code = display == null ? `#id { ${declarations} }` : `#id { display: ${display}; ${declarations} }`;
      const ids = featureIds(code);
      expect(ids).not.toContain('properties.align-items.stretch');
      expect(ids).not.toContain('properties.justify-content.space-between');
    }
  });

  test('keeps values that flex supports later', () => {
    // safe is not in the override table, so its BCD version still applies.
    expect(featureIds('#id { display: flex; align-items: safe center; }')).toContain('properties.align-items.safe');
  });

  test('keeps values shared by the flex and grid contexts', () => {
    // place-content: center is recorded at the same version for both contexts.
    expect(featureIds('#id { display: flex; place-content: center; }')).toContain('properties.place-content.center');
  });

  test('reports a partial implementation as partially supported', () => {
    const diagnostic = lint(
      '.a { display: flex; align-items: center; }',
      parseAst('.a { display: flex; align-items: center; }') as StyleSheetLike,
      options,
    ).find((item) => item.featureId === 'properties.align-items.context_flex');

    expect(diagnostic?.message).toContain('is partially supported in Chrome 51');
    expect(diagnostic?.message).toContain('absolute positioned children');
  });

  test('keeps the b.css contexts stable', () => {
    const ids = featureIds(bCss);
    expect(ids).toContain('properties.align-items.context_flex');
    expect(ids).toContain('properties.align-items.context_grid');
    expect(ids).toContain('properties.align-items.stretch');
    expect(ids).toContain('properties.justify-content.space-between');
  });
});

import * as csstree from '@eslint/css-tree';
import { expect, test } from 'vitest';

import { createDocumentView } from '~/document';

test('wraps nested nodes with absolute source offsets', () => {
  const code = '@media screen { #id { color: red; } }';
  const ast = csstree.parse(code, { positions: true }) as csstree.StyleSheet;
  const root = createDocumentView(code).wrapRoot(ast);

  const media = root.nodes[0];
  expect(media).toMatchObject({ name: 'media', startOffset: 0, type: 'atrule' });
  if (media?.type !== 'atrule') throw new Error('expected an at-rule');

  const rule = media.nodes?.[0];
  expect(rule).toMatchObject({ startOffset: code.indexOf('#id'), type: 'rule' });
  if (rule?.type !== 'rule') throw new Error('expected a rule');

  const declaration = rule.nodes[0];
  expect(declaration).toMatchObject({
    prop: 'color',
    startOffset: code.indexOf('color'),
    type: 'decl',
    value: 'red',
  });
  if (declaration?.type !== 'decl') throw new Error('expected a declaration');
  expect(declaration.valueStartIndex).toBe(code.indexOf('red') - code.indexOf('color'));
});

test('fails fast when a child node has no positions', () => {
  const code = '#id { color: red; }';
  const ast = csstree.parse(code, { positions: true }) as csstree.StyleSheet;
  const rule = ast.children.first as csstree.Rule;
  const declaration = rule.block.children.first as csstree.Declaration;
  delete declaration.loc;

  expect(() => createDocumentView(code).wrapRoot(ast)).toThrow(/positions/);
});

test('fails fast when a value has no positions', () => {
  const code = '#id { color: red; }';
  const ast = csstree.parse(code, { positions: true }) as csstree.StyleSheet;
  const rule = ast.children.first as csstree.Rule;
  const declaration = rule.block.children.first as csstree.Declaration;
  delete declaration.value.loc;

  expect(() => createDocumentView(code).wrapRoot(ast)).toThrow(/positions/);
});

import * as csstree from '@eslint/css-tree';
import { expect, test } from 'vitest';

import selectorParser from '~/selector_parser';

test('keeps source indices relative to the selector prelude', () => {
  const list = csstree.parse('a > b:hover', {
    context: 'selectorList',
    positions: true,
  }) as csstree.SelectorList;

  const entries: Array<[string, string, number, number]> = [];
  selectorParser()
    .ast(list)
    .walk((node) => {
      if (node.type === 'tag' || node.type === 'pseudo') {
        entries.push([node.type, node.value, node.sourceIndex, node.sourceEndIndex]);
      }
    });

  expect(entries).toEqual([
    ['tag', 'a', 0, 1],
    ['tag', 'b', 4, 5],
    ['pseudo', ':hover', 5, 11],
  ]);
});

test.each(['a', 'a > b', '[x=y i]', 'svg|a', ':is(a, b)', ':nth-child(2n+1)', '::before', '*', '&'])(
  'parses %s without throwing',
  (code) => {
    const list = csstree.parse(code, { context: 'selectorList', positions: true }) as csstree.SelectorList;
    expect(() => {
      selectorParser()
        .ast(list)
        .walk(() => 0);
    }).not.toThrow();
  },
);

test('parses a selector string', () => {
  expect(() => {
    selectorParser()
      .ast('a > b:focus-visible')
      .walk(() => 0);
  }).not.toThrow();
});

test('makes indices relative to the base offset', () => {
  const stylesheet = csstree.parse('  #id {}', { positions: true }) as csstree.StyleSheet;
  const rule = stylesheet.children.first as csstree.Rule;
  const prelude = rule.prelude as csstree.SelectorList;
  const base = prelude.loc?.start.offset ?? 0;
  const entries: number[] = [];
  selectorParser()
    .ast(prelude, base)
    .walk((node) => {
      if (node.type === 'id') entries.push(node.sourceIndex);
    });

  expect(entries).toEqual([0]);
});

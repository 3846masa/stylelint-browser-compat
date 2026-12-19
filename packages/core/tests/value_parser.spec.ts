import * as csstree from '@eslint/css-tree';
import { expect, test } from 'vitest';

import valueParser from '~/value_parser';

function parseValue(code: string) {
  return valueParser(csstree.parse(code, { context: 'value', positions: true }) as csstree.Value);
}

function parseRaw(code: string) {
  return valueParser({ type: 'Raw', value: code });
}

test('normalises CSS names for matching but keeps the original text', () => {
  const parsed = parseValue('VAR(--Foo, 10PX)');
  const fn = parsed.nodes[0];
  expect(fn).toMatchObject({ rawValue: 'VAR', type: 'function', value: 'var' });
  if (fn?.type !== 'function') throw new Error('expected a function');
  expect(fn.nodes[0]).toMatchObject({ rawValue: '--Foo', type: 'word', value: '--Foo' });
  expect(fn.nodes[2]?.type).toBe('word');
  expect(fn.nodes[2]?.value.trim()).toBe('10PX');
});

test.each([
  '',
  '1px',
  '1px 2px',
  'url(a.png)',
  '"a b"',
  '/* c */ red',
  '[a]',
  'U+0-7F',
  'calc(1px + 2px)',
  'rgb(0 0 0 / 50%)',
])('parses %s without throwing', (code) => {
  expect(() => parseValue(code)).not.toThrow();
});

test.each(['(', ')', 'calc(', '/*', '"abc', '1px)', 'url('])('parses malformed raw %s without throwing', (code) => {
  expect(() => parseRaw(code)).not.toThrow();
});

test('keeps content after an unmatched parenthesis', () => {
  const parsed = parseRaw('1px) red');
  expect(parsed.nodes.some((node) => node.type === 'word' && node.value === 'red')).toBe(true);
});

test('marks unclosed functions', () => {
  const parsed = parseRaw('calc(1px');
  expect(parsed.nodes[0]).toMatchObject({ type: 'function', unclosed: true });
});

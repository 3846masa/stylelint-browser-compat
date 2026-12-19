import { expect, test } from 'vitest';

import { setBounded } from '~/cache_utils';

test('evicts the oldest entry when the limit is reached', () => {
  const map = new Map<string, number>();
  setBounded(map, 'a', 1, 2);
  setBounded(map, 'b', 2, 2);
  setBounded(map, 'c', 3, 2);

  expect([...map]).toEqual([
    ['b', 2],
    ['c', 3],
  ]);
});

test('updating an existing key does not evict anything', () => {
  const map = new Map<string, number>([
    ['a', 1],
    ['b', 2],
  ]);
  setBounded(map, 'a', 3, 2);

  expect([...map]).toEqual([
    ['a', 3],
    ['b', 2],
  ]);
});

const lowerCaseIndexes = new WeakMap<ReadonlyMap<string, unknown>, Map<string, unknown>>();

function lowerCaseIndex<T>(map: ReadonlyMap<string, T>): Map<string, T> {
  let index = lowerCaseIndexes.get(map) as Map<string, T> | undefined;
  if (index == null) {
    index = new Map(Array.from(map, ([key, value]) => [key.toLowerCase(), value]));
    lowerCaseIndexes.set(map, index);
  }
  return index;
}

/**
 * Look up a map key case-insensitively. BCD keys often keep camelCase
 * (`rotateX`, `currentColor`) while CSS treats the written name as
 * case-insensitive.
 */
export function getCaseInsensitive<T>(map: ReadonlyMap<string, T>, key: string): T | undefined {
  const direct = map.get(key);
  if (direct != null) {
    return direct;
  }
  return lowerCaseIndex(map).get(key.toLowerCase());
}

export function hasCaseInsensitive(map: ReadonlyMap<string, unknown>, key: string): boolean {
  return getCaseInsensitive(map, key) != null;
}

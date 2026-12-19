import { createRequire } from 'node:module';

import type { Identifier } from '@mdn/browser-compat-data';

import { setBounded } from '~/cache_utils';

type BcdData = {
  css: Identifier;
};

let bcdData: BcdData | undefined;

/**
 * Load the compat data on first use. Importing the package must not pay for
 * the full 20 MB data file unless detection actually runs.
 */
function getBcd(): BcdData {
  if (bcdData == null) {
    const nodeRequire = createRequire(import.meta.url);
    bcdData = nodeRequire('@mdn/browser-compat-data') as BcdData;
  }
  return bcdData;
}

const MAX_COMPAT_DATA_CACHE_ENTRIES = 10_000;
const compatDataCache = new Map<string, object>();

/**
 * Resolve a dotted path in the CSS section of @mdn/browser-compat-data.
 */
export function getCompatData(path: string): object {
  const cached = compatDataCache.get(path);
  if (cached != null) {
    return cached;
  }

  let current: unknown = getBcd().css;
  for (const key of path.split('.')) {
    if (current == null || typeof current !== 'object' || !Object.hasOwn(current, key)) {
      current = {};
      break;
    }
    current = (current as Record<string, unknown>)[key];
  }

  const result = current == null || typeof current !== 'object' ? {} : current;
  setBounded(compatDataCache, path, result, MAX_COMPAT_DATA_CACHE_ENTRIES);
  return result;
}

export function getCompatIdentifier(path: string): Identifier | undefined {
  const identifier = getCompatData(path) as Identifier | undefined;
  if (identifier?.__compat == null) {
    return;
  }
  return identifier;
}

export type CompatNameSet = {
  has: (name: string) => boolean;
};

const EMPTY_KEYS: ReadonlySet<string> = new Set();

/**
 * A set of BCD keys that is built on first lookup instead of at import time.
 */
export function createCompatNameSet(path: string, ignoreKeys: ReadonlySet<string> = EMPTY_KEYS): CompatNameSet {
  let names: Set<string> | undefined;

  return {
    has(name: string): boolean {
      names ??= new Set(Object.keys(getCompatData(path)).filter((key) => key !== '__compat' && !ignoreKeys.has(key)));
      return names.has(name);
    },
  };
}

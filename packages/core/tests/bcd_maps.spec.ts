import fs from 'node:fs';
import path from 'node:path';

import { describe, expect, test } from 'vitest';

import { mediaFeatureNameMap } from '~/at-rules/media/media_feature_name_map';
import { MEDIA_FEATURE_VALUE_LIST } from '~/at-rules/media/media_feature_value_list';
import { createCompatNameSet, getCompatData, getCompatIdentifier } from '~/bcd';
import { typeUnitNameMap } from '~/types/attr/type_unit_name_map';
import { functionNameMap } from '~/types/function_name_map';
import { unitNameMap } from '~/types/unit_name_map';
import { valueNameMap } from '~/types/value_name_map';

const maps = {
  functionNameMap,
  mediaFeatureNameMap,
  typeUnitNameMap,
  unitNameMap,
  valueNameMap,
};

function walkFiles(directory: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      for (const file of walkFiles(full)) {
        files.push(file);
      }
    } else if (entry.name.endsWith('.ts')) {
      files.push(full);
    }
  }
  return files;
}

const FEATURE_ID_PATTERN = /['"`]((?:at-rules|properties|selectors|types)\.[a-zA-Z0-9.-]+)['"`]/g;

const sourceRoot = path.resolve(import.meta.dirname, '../src');
const testsRoot = import.meta.dirname;

test('every literal feature id in the source exists in BCD', () => {
  const ids = new Set<string>();
  for (const file of walkFiles(sourceRoot)) {
    for (const match of fs.readFileSync(file, 'utf8').matchAll(FEATURE_ID_PATTERN)) {
      ids.add(match[1] as string);
    }
  }

  expect([...ids].filter((id) => getCompatIdentifier(id) == null)).toEqual([]);
});

test('every feature id expected by a spec exists in BCD', () => {
  const ids = new Set<string>();
  for (const file of walkFiles(testsRoot)) {
    for (const match of fs
      .readFileSync(file, 'utf8')
      .matchAll(/messages\.(?:partiallySupported|rejected)\(\s*'([^']+)'/g)) {
      ids.add(match[1] as string);
    }
  }

  expect([...ids].filter((id) => getCompatIdentifier(id) == null)).toEqual([]);
});

test('compat name sets do not expose __compat', () => {
  expect(createCompatNameSet('at-rules.page').has('__compat')).toBe(false);
});

for (const [name, map] of Object.entries(maps)) {
  test(`${name} only references existing BCD entries`, () => {
    const missing = Array.from(map)
      .filter(([, id]) => getCompatIdentifier(id) == null)
      .map(([key, id]) => `${key} -> ${id}`);
    expect(missing).toEqual([]);
  });
}

function collectCompatIds(identifier: Record<string, unknown>, prefix: string): string[] {
  const ids: string[] = [];

  for (const [key, value] of Object.entries(identifier)) {
    if (key === '__compat') {
      ids.push(prefix);
      continue;
    }
    if (value != null && typeof value === 'object') {
      ids.push(...collectCompatIds(value as Record<string, unknown>, `${prefix}.${key}`));
    }
  }

  return ids;
}

/**
 * BCD entries under `at-rules.media` that are not media features (or are
 * values handled by a dedicated collector), so they do not belong in the two
 * name lists.
 */
const MEDIA_ENTRY_ALLOWLIST = new Set([
  'at-rules.media',
  'at-rules.media.calc',
  // Value-specific media features that are not detected yet.
  'at-rules.media.color-gamut.p3',
  'at-rules.media.color-gamut.rec2020',
  'at-rules.media.color-gamut.srgb',
  'at-rules.media.display-mode.browser',
  'at-rules.media.display-mode.fullscreen',
  'at-rules.media.display-mode.minimal-ui',
  'at-rules.media.display-mode.standalone',
  'at-rules.media.display-mode.window-controls-overlay',
  'at-rules.media.prefers-color-scheme.respects-inherited-scheme',
  // Entries handled by dedicated collectors or metadata, not by a name map.
  'at-rules.media.media_features',
  'at-rules.media.media_query_values',
  'at-rules.media.nested-queries',
  'at-rules.media.or_syntax',
  'at-rules.media.range_syntax',
]);

describe('media feature coverage', () => {
  const bcdMediaIds = collectCompatIds(getCompatData('at-rules.media') as Record<string, unknown>, 'at-rules.media');

  test('every BCD media entry is mapped or explicitly allowed', () => {
    const covered = new Set([
      ...mediaFeatureNameMap.values(),
      ...MEDIA_FEATURE_VALUE_LIST.map((item) => item.id),
      ...MEDIA_ENTRY_ALLOWLIST,
    ]);
    expect(bcdMediaIds.filter((id) => !covered.has(id))).toEqual([]);
  });

  test('the allowlist does not contain stale entries', () => {
    const bcdMediaIdSet = new Set(bcdMediaIds);
    expect([...MEDIA_ENTRY_ALLOWLIST].filter((id) => !bcdMediaIdSet.has(id))).toEqual([]);
  });
});

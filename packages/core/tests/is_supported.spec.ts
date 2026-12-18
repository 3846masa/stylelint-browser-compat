import type { BrowserName, SupportBlock } from '@mdn/browser-compat-data';
import { describe, expect, test } from 'vitest';

import { getPartialSupport, isSupported } from '~/is_supported';
import type { Target } from '~/types';

const defaultOptions = {
  allow: { flagged: false, partialImplementation: false, prefix: false },
};

const allowAllOptions = {
  allow: { flagged: true, partialImplementation: true, prefix: true },
};

function target(version: string, mdn: BrowserName = 'chrome', versionString = version): Target {
  return {
    target: { browserslist: mdn, mdn, name: mdn },
    version: Number.parseFloat(version),
    versionString,
  };
}

function support(entries: SupportBlock[BrowserName], mdn: BrowserName = 'chrome'): SupportBlock {
  return { [mdn]: entries };
}

describe('isSupported', () => {
  test('compares version_added with the target version', () => {
    const block = support({ version_added: '100' });
    expect(isSupported(block, target('64'), defaultOptions)).toBe(false);
    expect(isSupported(block, target('100'), defaultOptions)).toBe(true);
    expect(isSupported(block, target('101'), defaultOptions)).toBe(true);
  });

  test('keeps looking after a preview entry', () => {
    // Safari's line-clamp entry starts with "preview" and then lists 18.2.
    const block = support([{ version_added: 'preview' }, { version_added: '18.2', version_removed: '18.4' }]);
    expect(isSupported(block, target('18.2'), defaultOptions)).toBe(true);
    expect(isSupported(block, target('18.4'), defaultOptions)).toBe(false);
  });

  test('does not throw on a preview version_removed', () => {
    const block = support({ prefix: '-moz-', version_added: '4', version_removed: 'preview' }, 'firefox');
    expect(() => isSupported(block, target('10', 'firefox'), allowAllOptions)).not.toThrow();
    expect(isSupported(block, target('10', 'firefox'), allowAllOptions)).toBe(false);
  });

  test('treats version_added: false as unsupported', () => {
    expect(isSupported(support({ version_added: false }), target('100'), defaultOptions)).toBe(false);
  });

  test('treats a null version_added as unsupported', () => {
    const block = { chrome: { version_added: null } } as unknown as SupportBlock;
    expect(isSupported(block, target('100'), defaultOptions)).toBe(false);
  });

  test('trusts "≤X" as an upper bound', () => {
    const block = support({ version_added: '≤37' });
    expect(isSupported(block, target('37'), defaultOptions)).toBe(true);
    expect(isSupported(block, target('36'), defaultOptions)).toBe(true);
  });

  test('honours version_removed for "≤X" entries', () => {
    const block = support({ version_added: '≤15', version_removed: '35' });
    expect(isSupported(block, target('20'), defaultOptions)).toBe(true);
    expect(isSupported(block, target('40'), defaultOptions)).toBe(false);
  });

  test('returns undefined when the compat data has no entry for the target', () => {
    expect(isSupported(support({ version_added: '1' }), target('20', 'nodejs'), defaultOptions)).toBeUndefined();
    expect(isSupported({}, target('20'), defaultOptions)).toBeUndefined();
  });

  test('honours the prefix option', () => {
    const block = support({ prefix: '-webkit-', version_added: '1' });
    expect(isSupported(block, target('100'), defaultOptions)).toBe(false);
    expect(isSupported(block, target('100'), allowAllOptions)).toBe(true);
  });

  test('honours the flagged and partial implementation options', () => {
    const flagged = support({ flags: [{ name: 'layout.css.example', type: 'preference' }], version_added: '1' });
    expect(isSupported(flagged, target('100'), defaultOptions)).toBe(false);
    expect(isSupported(flagged, target('100'), allowAllOptions)).toBe(true);

    const partial = support({ partial_implementation: true, version_added: '1' });
    expect(isSupported(partial, target('100'), defaultOptions)).toBe(false);
    expect(isSupported(partial, target('100'), allowAllOptions)).toBe(true);

    const emptyFlags = { chrome: { flags: [], version_added: '1' } } as unknown as SupportBlock;
    expect(isSupported(emptyFlags, target('100'), defaultOptions)).toBe(true);
  });

  test('does not count alternative_name entries as support for the written syntax', () => {
    const block = support({ alternative_name: '-webkit-font-smoothing', version_added: '1' });
    expect(isSupported(block, target('120'), defaultOptions)).toBe(false);
  });

  test('uses the full browserslist range version', () => {
    const block = support({ version_added: '4.4.3' }, 'webview_android');
    expect(isSupported(block, target('4.4', 'webview_android', '4.4.3-4.4.4'), defaultOptions)).toBe(true);
  });

  test('respects version_removed', () => {
    const block = support({ version_added: '10', version_removed: '15' });
    expect(isSupported(block, target('12'), defaultOptions)).toBe(true);
    expect(isSupported(block, target('15'), defaultOptions)).toBe(false);
  });
});

describe('getPartialSupport', () => {
  test('returns the notes of a partial entry in the target range', () => {
    const block = support([
      { version_added: '52' },
      { notes: 'older behaviour', partial_implementation: true, version_added: '21', version_removed: '52' },
    ]);
    expect(getPartialSupport(block, target('30'))).toEqual({ notes: 'older behaviour' });
    expect(getPartialSupport(block, target('52'))).toBeUndefined();
  });

  test('returns an empty object when the partial entry has no notes', () => {
    const block = support({ partial_implementation: true, version_added: '1' });
    expect(getPartialSupport(block, target('10'))).toEqual({});
  });

  test('ignores partial entries that do not apply to the target', () => {
    const block = support({ partial_implementation: true, version_added: '100' });
    expect(getPartialSupport(block, target('50'))).toBeUndefined();
    expect(getPartialSupport(support({ version_added: '1' }), target('50'))).toBeUndefined();
  });
});

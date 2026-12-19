import { describe, expect, test } from 'vitest';

import { parseBrowsersListVersion } from '~/parse_browserslist_version';

describe('parseBrowsersListVersion', () => {
  test('keeps the raw version label for ranges', () => {
    const [target] = parseBrowsersListVersion(['android 4.4.3-4.4.4']);
    expect(target?.versionString).toBe('4.4.3-4.4.4');
  });

  test('normalises the op_mob 10 special case', () => {
    const [target] = parseBrowsersListVersion(['op_mob 10']);
    expect(target).toMatchObject({ version: 10.1, versionString: '10' });
  });

  test('keeps only the oldest version of each browser', () => {
    const targets = parseBrowsersListVersion(['safari 27.2', 'safari 27.1', 'safari 27']);
    expect(targets).toHaveLength(1);
    expect(targets[0]?.versionString).toBe('27');
  });

  test('sorts versions with semver rather than parseFloat', () => {
    const targets = parseBrowsersListVersion(['safari 15.10', 'safari 15.9']);
    expect(targets).toHaveLength(1);
    expect(targets[0]?.versionString).toBe('15.9');
  });

  test('drops unmapped browsers', () => {
    expect(parseBrowsersListVersion(['op_mini all'])).toEqual([]);
  });

  test('maps Android Chrome to chrome_android', () => {
    const [target] = parseBrowsersListVersion(['and_chr 120']);
    expect(target?.target.mdn).toBe('chrome_android');
  });
});

/**
 * Media feature values whose support is tracked as a separate BCD entry.
 * Keep in sync with `media_feature_name_map.ts`; `bcd_maps.test.ts` checks
 * that every leaf under `at-rules.media` is covered by one of the two (or by
 * an explicit allowlist entry for values that are not detected yet).
 */
export const MEDIA_FEATURE_VALUE_LIST = [
  { feature: 'display-mode', id: `at-rules.media.display-mode.picture-in-picture`, value: 'picture-in-picture' },
  { feature: 'prefers-color-scheme', id: `at-rules.media.prefers-color-scheme.no-preference`, value: 'no-preference' },
];

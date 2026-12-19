/**
 * Values that flex supports earlier than BCD records.
 *
 * BCD has one support entry per value keyword, often recorded at the grid
 * version. These overrides hold the flex versions, applied when the layout
 * context of the rule is flex. Only values that are known to work in flex are
 * listed; unlisted values keep the BCD version.
 *
 * The versions are the Chrome flexbox releases: unprefixed flexbox shipped in
 * Chrome 29 (Chrome 21 for the prefixed syntax).
 */
export const flexValueOverrides = new Map<string, string>([
  ['properties.align-content.space-around', '29'],
  ['properties.align-content.space-between', '29'],
  ['properties.align-items.stretch', '29'],
  ['properties.align-self.stretch', '29'],
  ['properties.justify-content.space-around', '29'],
  ['properties.justify-content.space-between', '29'],
]);

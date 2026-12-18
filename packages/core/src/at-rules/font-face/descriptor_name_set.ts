import { createCompatNameSet } from '~/bcd';

const IGNORE_KEYS = new Set<string>(['SVG_fonts', 'WOFF', 'WOFF_2']);

export const descriptorNameSet = createCompatNameSet('at-rules.font-face', IGNORE_KEYS);

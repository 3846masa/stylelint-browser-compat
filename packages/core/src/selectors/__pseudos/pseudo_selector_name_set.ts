import { createCompatNameSet } from '~/bcd';

const IGNORE_KEYS = new Set<string>([
  'attribute',
  'child',
  'class',
  'column',
  'descendant',
  'id',
  'list',
  'namespace',
  'type',
  'universal',
  // for @page at-rule
  'first',
  // same as :host
  'hostfunction',
]);

export const pseudoSelectorNameSet = createCompatNameSet('selectors', IGNORE_KEYS);

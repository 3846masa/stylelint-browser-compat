import * as csstree from '@eslint/css-tree';

import { assertAstNestingDepth } from '~/limits';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').AtRule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const prelude = node.prelude;
  if (prelude == null) {
    return [];
  }

  const features: Feature[] = [];
  const relative = (offset: number): number => offset - node.startOffset;

  assertAstNestingDepth(prelude, 'CSS at-rule prelude');
  csstree.walk(prelude, (child) => {
    if (child.type === 'Function' && child.name.toLowerCase() === 'supports') {
      features.push({
        endIndex: relative(child.loc?.end.offset ?? 0),
        id: `at-rules.import.supports`,
        index: relative(child.loc?.start.offset ?? 0),
        name: `"supports()" function of the @import`,
        node,
      });
    }

    if (
      (child.type === 'Function' && child.name.toLowerCase() === 'layer') ||
      (child.type === 'Identifier' && child.name.toLowerCase() === 'layer')
    ) {
      features.push({
        endIndex: relative(child.loc?.end.offset ?? 0),
        id: `at-rules.import.layer`,
        index: relative(child.loc?.start.offset ?? 0),
        name: `"layer" function of the @import`,
        node,
      });
    }
  });

  return features;
}

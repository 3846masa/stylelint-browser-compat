import * as csstree from '@eslint/css-tree';

import { assertAstNestingDepth } from '~/limits';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').AtRule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const features: Feature[] = [];
  const prelude = node.prelude;

  if (prelude == null) {
    return features;
  }

  assertAstNestingDepth(prelude, 'CSS at-rule prelude');
  csstree.walk(prelude, (child) => {
    if (child.type !== 'FeatureFunction' || child.loc == null) {
      return;
    }

    const value = child.value;
    if (value.type !== 'Declaration' || !value.property.startsWith('--')) {
      return;
    }

    features.push({
      endIndex: child.loc.end.offset - node.startOffset,
      id: `at-rules.container.style_queries_for_custom_properties`,
      index: child.loc.start.offset - node.startOffset,
      name: `Style queries for custom properties`,
      node,
    });
  });

  return features;
}

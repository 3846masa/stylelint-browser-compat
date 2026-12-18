import * as csstree from '@eslint/css-tree';

import { assertAstNestingDepth } from '~/limits';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').AtRule;
};

const SUPPORTED_FUNCTIONS = [
  { id: `at-rules.supports.font-format`, name: `font-format` },
  { id: `at-rules.supports.font-tech`, name: `font-tech` },
  { id: `at-rules.supports.selector`, name: `selector` },
] as const;

export function collectFeatures({ node }: Params): Feature[] {
  const features: Feature[] = [];
  const prelude = node.prelude;

  if (prelude == null) {
    return features;
  }

  assertAstNestingDepth(prelude, 'CSS at-rule prelude');
  csstree.walk(prelude, (child) => {
    // Only the innermost construct for the function: AtrulePrelude and
    // Condition generate the same text as their children.
    if (child.loc == null || child.type !== 'FeatureFunction') {
      return;
    }

    const text = csstree.generate(child).toLowerCase();

    for (const { id, name } of SUPPORTED_FUNCTIONS) {
      if (!text.startsWith(`${name}(`)) {
        continue;
      }

      features.push({
        endIndex: child.loc.end.offset - node.startOffset,
        id,
        index: child.loc.start.offset - node.startOffset,
        name: `"${name}()" function in @supports`,
        node,
      });
    }
  });

  return features;
}

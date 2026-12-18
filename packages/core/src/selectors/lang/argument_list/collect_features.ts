import * as csstree from '@eslint/css-tree';

import { assertAstNestingDepth } from '~/limits';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').Rule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const prelude = node.prelude;
  if (prelude.type !== 'SelectorList') {
    return [];
  }

  const features: Feature[] = [];

  assertAstNestingDepth(prelude, 'CSS selector');
  csstree.walk(prelude, (child) => {
    if (child.type !== 'PseudoClassSelector' || child.name.toLowerCase() !== 'lang' || child.children == null) {
      return;
    }

    const grandchildren: csstree.CssNode[] = [];
    child.children.forEach((grandchild) => grandchildren.push(grandchild));

    const hasComma = grandchildren.some((grandchild) => {
      if (grandchild.type === 'Operator') {
        return grandchild.value.trim() === ',';
      }
      if (grandchild.type === 'Raw') {
        return grandchild.value.includes(',');
      }
      if (grandchild.type === 'SelectorList') {
        return grandchild.children.size > 1;
      }
      return false;
    });

    if (!hasComma) {
      return;
    }

    features.push({
      endIndex: (child.loc?.end.offset ?? 0) - node.startOffset,
      id: `selectors.lang.argument_list`,
      index: (child.loc?.start.offset ?? 0) - node.startOffset,
      name: `Comma-separated list of language codes for :lang()`,
      node,
    });
  });

  return features;
}

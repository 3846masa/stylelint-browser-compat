import * as csstree from '@eslint/css-tree';

import { assertAstNestingDepth } from '~/limits';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').Rule;
};

const LANG_PATTERN = /:lang\(([^)]*)\)/gi;

export function collectFeatures({ node }: Params): Feature[] {
  const prelude = node.prelude;
  const features: Feature[] = [];

  const push = (index: number, endIndex: number): void => {
    features.push({
      endIndex,
      id: `selectors.lang.wildcards`,
      index,
      name: `Wildcard matching for :lang()`,
      node,
    });
  };

  assertAstNestingDepth(prelude, 'CSS selector');
  csstree.walk(prelude, (child) => {
    if (child.type === 'PseudoClassSelector' && child.name.toLowerCase() === 'lang' && child.loc != null) {
      if (child.children != null && csstree.generate(child).includes('*')) {
        push(child.loc.start.offset - node.startOffset, child.loc.end.offset - node.startOffset);
      }
      return;
    }

    if (child.type !== 'Raw' || child.loc == null) {
      return;
    }

    // Raw nodes keep the original source text, so indices in `value` map
    // directly onto the source offsets (unlike a regenerated selector string).
    const base = child.loc.start.offset - node.startOffset;
    for (const match of child.value.matchAll(LANG_PATTERN)) {
      const args = match[1] ?? '';
      if (!args.includes('*')) {
        continue;
      }
      push(base + match.index, base + match.index + match[0].length);
    }
  });

  return features;
}

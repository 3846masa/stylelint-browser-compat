import { descriptorNameSet } from '~/at-rules/font-palette-values/descriptor_name_set';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').AtRule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const features: Feature[] = [];

  node.walkDecls((decl) => {
    if (!descriptorNameSet.has(decl.prop)) {
      return;
    }

    features.push({
      endIndex: decl.prop.length,
      id: `at-rules.font-palette-values.${decl.prop}`,
      index: 0,
      name: `"${decl.prop}" descriptor of the @font-palette-values`,
      node: decl,
    });
  });

  return features;
}

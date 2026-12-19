import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== ':not') {
    return [];
  }

  const features: Feature[] = [];

  if (node.nodes.length >= 2) {
    const index = node.sourceIndex;
    const endIndex = node.sourceEndIndex;

    features.push({
      endIndex,
      id: `selectors.not.selector_list`,
      index,
      name: `":not" pseudo-class with several selectors`,
      node: parent,
    });
  }

  return features;
}

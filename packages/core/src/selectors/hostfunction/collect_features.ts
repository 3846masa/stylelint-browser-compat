import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== ':host' || node.nodes.length === 0) {
    return [];
  }

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  const features: Feature[] = [
    {
      endIndex,
      id: `selectors.hostfunction`,
      index,
      name: `":host()" pseudo-class`,
      node: parent,
    },
  ];

  return features;
}

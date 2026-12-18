import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== '::cue' || node.nodes.length === 0) {
    return [];
  }

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  const features: Feature[] = [
    {
      endIndex,
      id: `selectors.cue.selector_argument`,
      index,
      name: `"::cue" pseudo-element with selector argument`,
      node: parent,
    },
  ];

  return features;
}

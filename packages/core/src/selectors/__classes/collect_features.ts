import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').ClassName;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  features.push({
    endIndex,
    id: `selectors.class`,
    index,
    name: `Class selector`,
    node: parent,
  });

  return features;
}

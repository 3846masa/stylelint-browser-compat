import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Universal;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];

  if (node.namespace === true) {
    const index = node.sourceIndex - 1;

    features.push({
      endIndex: index + 1,
      id: `selectors.namespace`,
      index,
      name: `Namespace selector`,
      node: parent,
    });
  } else if (node.namespace === '*') {
    const namespaceLength = `${node.namespace}|`.length;
    const index = node.sourceIndex - namespaceLength;
    const endIndex = index + namespaceLength;

    features.push({
      endIndex,
      id: `selectors.universal.namespaces`,
      index,
      name: `Universal namespace selector`,
      node: parent,
    });
  }

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;
  features.push({
    endIndex,
    id: `selectors.universal`,
    index,
    name: `Universal selector`,
    node: parent,
  });

  return features;
}

import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (parent.prop !== '-moz-orient') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }

    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    if (node.value === 'inline') {
      features.push({
        endIndex,
        id: `properties.-moz-orient.inline`,
        index,
        name: `"inline" value specified as -moz-orient`,
        node: parent,
      });
    }
    if (node.value === 'block') {
      features.push({
        endIndex,
        id: `properties.-moz-orient.block`,
        index,
        name: `"block" value specified as -moz-orient`,
        node: parent,
      });
    }
  }

  return features;
}

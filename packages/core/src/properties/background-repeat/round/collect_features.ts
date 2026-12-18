import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-repeat') {
    return [];
  }

  const features: Feature[] = [];

  const offset = parent.valueStartIndex;

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }

    if (node.value === 'round') {
      const index = offset + node.sourceIndex;
      const endIndex = offset + node.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.background-repeat.round`,
        index,
        name: `"round" value specified as background-repeat`,
        node: parent,
      });
    }
  }

  return features;
}

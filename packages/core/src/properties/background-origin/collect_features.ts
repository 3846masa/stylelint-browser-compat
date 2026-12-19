import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-origin') {
    return [];
  }

  const features: Feature[] = [];

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }

    if (node.value === 'content-box') {
      const offset = parent.valueStartIndex;
      const index = offset + node.sourceIndex;
      const endIndex = offset + node.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.background-origin.content-box`,
        index,
        name: `"content-box" value specified as background-origin`,
        node: parent,
      });
    }
  }

  return features;
}

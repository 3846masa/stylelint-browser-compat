import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background') {
    return [];
  }

  const offset = parent.valueStartIndex;

  const features: Feature[] = [];

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      const index = offset;
      const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

      features.push({
        endIndex,
        id: `properties.background.multiple_backgrounds`,
        index,
        name: `Multiple backgrounds`,
        node: parent,
      });
      break;
    }
  }

  return features;
}

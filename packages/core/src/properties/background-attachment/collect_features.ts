import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-attachment') {
    return [];
  }

  const features: Feature[] = [];

  const offset = parent.valueStartIndex;
  let isMultipleBackground = false;

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      isMultipleBackground = true;
      continue;
    }
    if (node.type !== 'word') {
      continue;
    }

    if (node.value === 'fixed') {
      const index = offset + node.sourceIndex;
      const endIndex = offset + node.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.background-attachment.fixed`,
        index,
        name: `"fixed" value specified as background-attachment`,
        node: parent,
      });
    } else if (node.value === 'local') {
      const index = offset + node.sourceIndex;
      const endIndex = offset + node.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.background-attachment.local`,
        index,
        name: `"local" value specified as background-attachment`,
        node: parent,
      });
    }
  }

  if (isMultipleBackground) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.background-attachment.multiple_backgrounds`,
      index,
      name: `Multiple backgrounds`,
      node: parent,
    });
  }

  return features;
}

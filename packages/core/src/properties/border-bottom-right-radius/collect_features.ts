import type { Feature } from '~/types';
import { unit } from '~/value_parser';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'border-bottom-right-radius') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  if (nodes.length >= 3) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.border-bottom-right-radius.elliptical_corners`,
      index,
      name: `Elliptical corner by border-bottom-right-radius`,
      node: parent,
    });
  }

  for (const node of nodes) {
    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    if (node.type === 'word') {
      const result = unit(node.value);

      if (result !== false && result.unit === '%') {
        features.push({
          endIndex,
          id: `properties.border-bottom-right-radius.percentages`,
          index,
          name: `Percentage value specified as border-bottom-right-radius`,
          node: parent,
        });
      }
    }
  }

  return features;
}

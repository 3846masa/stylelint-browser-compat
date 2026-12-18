import type { Feature } from '~/types';
import { unit } from '~/value_parser';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'border-radius') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  let isEllipticalBorder = false;

  for (const node of nodes) {
    if (node.type === 'word') {
      const result = unit(node.value);

      if (result !== false && result.unit === '%') {
        const index = offset + node.sourceIndex;
        const endIndex = offset + node.sourceEndIndex;

        features.push({
          endIndex,
          id: `properties.border-radius.percentages`,
          index,
          name: `Percentage value specified as border-radius`,
          node: parent,
        });
      }
    }

    if (node.type === 'div' && node.value === '/') {
      isEllipticalBorder = true;
    }
  }

  if (isEllipticalBorder) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.border-radius.elliptical_borders`,
      index,
      name: `Elliptical borders by border-radius`,
      node: parent,
    });
  }

  return features;
}

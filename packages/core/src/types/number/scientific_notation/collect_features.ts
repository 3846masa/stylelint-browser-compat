import type { Feature } from '~/types';
import type { Dimension } from '~/value_parser';

type Params = {
  dimension: Dimension;
  node: import('~/value_parser').WordNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ dimension, node, parent }: Params): Feature[] {
  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  if (/e/i.test(dimension.number)) {
    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceIndex + dimension.number.length;

    features.push({
      endIndex,
      id: `types.number.scientific_notation`,
      index,
      name: `Scientific notation for number`,
      node: parent,
    });
  }

  return features;
}

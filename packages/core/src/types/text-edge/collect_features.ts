import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (parent.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'text-box-edge') {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const first = nodes.find((node) => node.type === 'word');

  if (first != null && getCompatIdentifier('types.text-edge') != null) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.text-edge`,
      index: offset + first.sourceIndex,
      name: `text edge value`,
      node: parent,
    });
  }

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }
    const id = `types.text-edge.${node.value.toLowerCase()}`;
    if (getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id,
      index: offset + node.sourceIndex,
      name: `"${node.value}" text edge`,
      node: parent,
    });
  }

  return features;
}

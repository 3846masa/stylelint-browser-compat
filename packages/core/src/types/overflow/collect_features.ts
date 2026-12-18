import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const OVERFLOW_PROPERTIES = new Set(['overflow', 'overflow-block', 'overflow-inline', 'overflow-x', 'overflow-y']);

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (!OVERFLOW_PROPERTIES.has(parent.prop.replace(/^-(webkit|moz|ms|o)-/, ''))) {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const first = nodes.find((node) => node.type === 'word');

  if (first != null && getCompatIdentifier('types.overflow') != null) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.overflow`,
      index: offset + first.sourceIndex,
      name: `overflow value`,
      node: parent,
    });
  }

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }
    const keyword = node.value.toLowerCase();
    const id = keyword === 'clip' || keyword === 'overlay' ? `types.overflow.${keyword}` : void 0;
    if (id == null || getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id,
      index: offset + node.sourceIndex,
      name: `"${node.value}" value for overflow`,
      node: parent,
    });
  }

  return features;
}

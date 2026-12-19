import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const RANGE_PROPERTIES = new Set(['animation-range', 'animation-range-end', 'animation-range-start']);
const NAMES = new Set(['contain', 'cover', 'entry', 'exit', 'scroll']);

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (!RANGE_PROPERTIES.has(parent.prop.replace(/^-(webkit|moz|ms|o)-/, ''))) {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const first = nodes.find((node) => node.type === 'word');

  if (first != null && getCompatIdentifier('types.timeline-range-name') != null) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.timeline-range-name`,
      index: offset + first.sourceIndex,
      name: `timeline range name`,
      node: parent,
    });
  }

  for (const node of nodes) {
    if (node.type !== 'word' || !NAMES.has(node.value.toLowerCase())) {
      continue;
    }
    const id = `types.timeline-range-name.${node.value.toLowerCase()}`;
    if (getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id,
      index: offset + node.sourceIndex,
      name: `"${node.value}" timeline range`,
      node: parent,
    });
  }

  return features;
}

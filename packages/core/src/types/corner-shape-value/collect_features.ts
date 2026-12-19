import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const KEYWORDS = new Set(['bevel', 'notch', 'round', 'scoop', 'square', 'squircle']);

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (parent.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'corner-shape') {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const first = nodes.find((node) => node.type !== 'space');

  if (first != null && getCompatIdentifier('types.corner-shape-value') != null) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.corner-shape-value`,
      index: offset + first.sourceIndex,
      name: `corner shape value`,
      node: parent,
    });
  }

  for (const node of nodes) {
    let key: string | undefined;
    if (node.type === 'word' && KEYWORDS.has(node.value.toLowerCase())) {
      key = node.value.toLowerCase();
    } else if (node.type === 'function' && node.value.toLowerCase() === 'superellipse') {
      key = 'superellipse';
    }
    if (key == null) {
      continue;
    }
    const id = `types.corner-shape-value.${key}`;
    if (getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id,
      index: offset + node.sourceIndex,
      name: `"${key}" corner shape`,
      node: parent,
    });
  }

  return features;
}

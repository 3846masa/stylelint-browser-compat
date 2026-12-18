import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const SIZE_KEYWORDS = new Set([
  'closest-side',
  'closest-corner',
  'farthest-side',
  'farthest-corner',
  'contain',
  'cover',
]);

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  for (const child of node.nodes) {
    if (child.type !== 'word') {
      continue;
    }
    const value = child.value.toLowerCase();

    const id = value === 'at' ? `types.ray.position` : SIZE_KEYWORDS.has(value) ? `types.ray.size` : void 0;
    if (id == null || getCompatIdentifier(id) == null) {
      continue;
    }

    features.push({
      endIndex: offset + child.sourceEndIndex,
      id,
      index: offset + child.sourceIndex,
      name: value === 'at' ? `at <position> in ray()` : `"${value}" size in ray()`,
      node: parent,
    });
  }

  return features;
}

import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').Declaration;
  valueRoot: import('~/value_parser').ParsedValue;
};

export function collectFeatures({ node, valueRoot }: Params): Feature[] {
  if (node.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'animation') {
    return [];
  }

  const features: Feature[] = [];
  const offset = node.valueStartIndex;

  for (const valueNode of valueRoot.nodes) {
    if (valueNode.type !== 'function' || !['scroll', 'view'].includes(valueNode.value.toLowerCase())) {
      continue;
    }
    const id = `properties.animation.animation-timeline_included`;
    if (getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + valueNode.sourceEndIndex,
      id,
      index: offset + valueNode.sourceIndex,
      name: `animation-timeline included in the animation shorthand`,
      node,
    });
  }

  return features;
}

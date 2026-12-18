import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').Declaration;
  valueRoot: import('~/value_parser').ParsedValue;
};

export function collectFeatures({ node, valueRoot }: Params): Feature[] {
  if (node.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'content') {
    return [];
  }

  const features: Feature[] = [];
  const offset = node.valueStartIndex;

  const nextString: Array<import('~/value_parser').StringNode | undefined> = [];
  let upcomingString: import('~/value_parser').StringNode | undefined;
  for (let index = valueRoot.nodes.length - 1; index >= 0; index -= 1) {
    nextString[index] = upcomingString;
    const item = valueRoot.nodes[index];
    if (item?.type === 'string') {
      upcomingString = item;
    }
  }

  for (const [index, valueNode] of valueRoot.nodes.entries()) {
    if (valueNode.type !== 'div' || valueNode.value !== '/') {
      continue;
    }
    const alternative = nextString[index];
    const id = `properties.content.alt_text`;
    if (alternative == null || getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + alternative.sourceEndIndex,
      id,
      index: offset + alternative.sourceIndex,
      name: `Alternative text for content`,
      node,
    });
  }

  return features;
}

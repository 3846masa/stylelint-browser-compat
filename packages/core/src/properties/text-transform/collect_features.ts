import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const LANGUAGE_FEATURES = new Map<string, string[]>([
  ['az', ['turkic_is']],
  ['de', ['uppercase_eszett']],
  ['el', ['greek_accented_characters', 'lowercase_sigma']],
  ['nl', ['dutch_ij_digraph']],
  ['tr', ['turkic_is']],
]);

type Params = {
  context: import('~/types').CollectContext;
  node: import('~/document').Declaration;
  valueRoot: import('~/value_parser').ParsedValue;
};

export function collectFeatures({ context, node, valueRoot }: Params): Feature[] {
  if (node.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'text-transform') {
    return [];
  }

  const keyword = valueRoot.nodes.find(
    (valueNode) => valueNode.type === 'word' && valueNode.value.toLowerCase() !== 'none',
  );
  if (keyword == null || keyword.type !== 'word') {
    return [];
  }

  const offset = node.valueStartIndex;
  const features: Feature[] = [];

  for (const language of context.languages ?? []) {
    for (const key of LANGUAGE_FEATURES.get(language) ?? []) {
      const id = `properties.text-transform.${key}`;
      if (getCompatIdentifier(id) == null) {
        continue;
      }
      features.push({
        endIndex: offset + keyword.sourceEndIndex,
        id,
        index: offset + keyword.sourceIndex,
        name: `Language-specific text-transform for "${language}"`,
        node,
      });
    }
  }

  return features;
}

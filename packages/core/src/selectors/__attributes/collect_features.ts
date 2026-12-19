import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Attribute;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  features.push({
    endIndex,
    id: `selectors.attribute`,
    index,
    name: `Attribute selector`,
    node: parent,
  });

  if (node.insensitive || node.raws.insensitiveFlag === 'i' || node.raws.insensitiveFlag === 'I') {
    features.push({
      endIndex,
      id: `selectors.attribute.case_insensitive_modifier`,
      index,
      name: `Attribute selector with case-insensitive modifier`,
      node: parent,
    });
  }

  if (node.raws.insensitiveFlag === 's' || node.raws.insensitiveFlag === 'S') {
    features.push({
      endIndex,
      id: `selectors.attribute.case_sensitive_modifier`,
      index,
      name: `Attribute selector with case-sensitive modifier`,
      node: parent,
    });
  }

  return features;
}

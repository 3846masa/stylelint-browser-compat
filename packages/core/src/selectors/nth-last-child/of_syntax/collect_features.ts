import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== ':nth-last-child') {
    return [];
  }

  const features: Feature[] = [];

  const notation = node.map(String).join(',');
  if (/\bof\b/.test(notation)) {
    const index = node.sourceIndex;
    const endIndex = node.sourceEndIndex;

    features.push({
      endIndex,
      id: `selectors.nth-last-child.of_syntax`,
      index,
      name: `"of" syntax of :nth-last-child pseudo-class`,
      node: parent,
    });
  }

  return features;
}

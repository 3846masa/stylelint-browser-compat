import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== ':hover') {
    return [];
  }

  const features: Feature[] = [];

  let current: import('~/selector_parser').Node | undefined = node;

  while ((current = current.prev())) {
    if (!['id', 'class', 'attribute', 'tag', 'pseudo'].includes(current.type)) {
      break;
    }

    const index = node.sourceIndex;
    const endIndex = node.sourceEndIndex;

    if (current.type === 'tag') {
      if (current.value.toLowerCase() === 'a') {
        features.push({
          endIndex,
          id: `selectors.hover.a_elements`,
          index,
          name: `":hover" pseudo-class with the anchor tag`,
          node: parent,
        });
      } else {
        features.push({
          endIndex,
          id: `selectors.hover.all_elements`,
          index,
          name: `":hover" pseudo-class with any tag`,
          node: parent,
        });
      }
    }
  }

  return features;
}

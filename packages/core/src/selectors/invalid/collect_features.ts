import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== ':invalid') {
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

    if (current.type === 'tag' && current.value.toLowerCase() === 'form') {
      features.push({
        endIndex,
        id: `selectors.invalid.form`,
        index,
        name: `":invalid" pseudo-class with the form tag`,
        node: parent,
      });
    }
  }

  return features;
}

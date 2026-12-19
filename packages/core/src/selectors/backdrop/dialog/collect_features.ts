import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  if (node.value !== '::backdrop') {
    return [];
  }

  const features: Feature[] = [];

  let current: import('~/selector_parser').Node | undefined = node;

  while ((current = current.prev())) {
    if (!['id', 'class', 'attribute', 'tag', 'pseudo'].includes(current.type)) {
      break;
    }

    if (current.type === 'tag' && current.value.toLowerCase() === 'dialog') {
      const index = node.sourceIndex;
      const endIndex = node.sourceEndIndex;

      features.push({
        endIndex,
        id: `selectors.backdrop.dialog`,
        index,
        name: `"::backdrop" pseudo-element for the dialog tag`,
        node: parent,
      });
    }
  }

  return features;
}

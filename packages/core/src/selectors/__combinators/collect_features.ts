import type { Feature } from '~/types';

type Params = {
  node: import('~/selector_parser').Combinator;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  switch (node.value) {
    case '+': {
      features.push({
        endIndex,
        id: `selectors.next-sibling`,
        index,
        name: `Next-sibling combinator`,
        node: parent,
      });
      break;
    }
    case '>': {
      features.push({
        endIndex,
        id: `selectors.child`,
        index,
        name: `Child combinator`,
        node: parent,
      });
      break;
    }
    case ' ': {
      features.push({
        endIndex,
        id: `selectors.descendant`,
        index,
        name: `Descendant combinator`,
        node: parent,
      });
      break;
    }
    case '~': {
      features.push({
        endIndex,
        id: `selectors.subsequent-sibling`,
        index,
        name: `Subsequent-sibling combinator`,
        node: parent,
      });
      break;
    }
  }

  return features;
}

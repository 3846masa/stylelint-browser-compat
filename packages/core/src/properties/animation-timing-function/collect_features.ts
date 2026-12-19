import type { Feature } from '~/types';

const JUMP_TERM_WORD_LIST = ['jump-start', 'jump-end', 'jump-none', 'jump-both'];

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'animation' && prop !== 'animation-timing-function') {
    return [];
  }

  const features: Feature[] = [];

  for (const node of nodes) {
    if (node.type !== 'function' || node.value !== 'steps') {
      continue;
    }

    if (node.nodes[0]?.type !== 'word' || node.nodes[1]?.type !== 'div' || node.nodes[2]?.type !== 'word') {
      continue;
    }

    const jumptermNode = node.nodes[2];
    if (!JUMP_TERM_WORD_LIST.includes(jumptermNode.value)) {
      continue;
    }

    const offset = parent.valueStartIndex;
    const index = offset + jumptermNode.sourceIndex;
    const endIndex = offset + jumptermNode.sourceEndIndex;
    features.push({
      endIndex,
      id: `properties.animation-timing-function.jump`,
      index,
      name: `"${jumptermNode.value}" keyword for steps() specified as animation-timing-function`,
      node: parent,
    });
  }

  return features;
}

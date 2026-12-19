import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'justify-content') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }

    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    switch (node.value) {
      case 'left':
      case 'right': {
        features.push({
          endIndex,
          id: `properties.justify-content.${node.value}`,
          index,
          name: `"${node.value}" value specified as justify-content`,
          node: parent,
        });
        break;
      }
      case 'safe':
      case 'unsafe': {
        features.push({
          endIndex,
          id: `properties.justify-content.${node.value}`,
          index,
          name: `"${node.value}" value specified as justify-content`,
          node: parent,
        });
        break;
      }
      case 'space-evenly': {
        features.push({
          endIndex,
          id: `properties.justify-content.space-evenly`,
          index,
          name: `"${node.value}" value specified as justify-content`,
          node: parent,
        });
        break;
      }
      case 'start':
      case 'end': {
        features.push({
          endIndex,
          id: `properties.justify-content.${node.value}`,
          index,
          name: `"${node.value}" value specified as justify-content`,
          node: parent,
        });
        break;
      }
      case 'stretch': {
        features.push({
          endIndex,
          id: `properties.justify-content.stretch`,
          index,
          name: `"${node.value}" value specified as justify-content`,
          node: parent,
        });
        break;
      }
    }
  }

  return features;
}

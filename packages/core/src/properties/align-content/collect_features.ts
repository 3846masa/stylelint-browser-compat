import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'align-content') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  if (nodes.length === 3 && nodes[0]?.type === 'word' && nodes[1]?.type === 'space' && nodes[2]?.type === 'word') {
    const first = nodes[0];
    const second = nodes[2];

    if (first.value === 'first' && second.value === 'baseline') {
      const index = offset + first.sourceIndex;
      const endIndex = offset + second.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.align-content.first_baseline`,
        index,
        name: `"first baseline" value specified as align-content`,
        node: parent,
      });
    }

    if (first.value === 'last' && second.value === 'baseline') {
      const index = offset + first.sourceIndex;
      const endIndex = offset + second.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.align-content.last_baseline`,
        index,
        name: `"last baseline" value specified as align-content`,
        node: parent,
      });
    }

    if (first.value === 'safe' || first.value === 'unsafe') {
      const index = offset + first.sourceIndex;
      const endIndex = offset + first.sourceEndIndex;

      features.push({
        endIndex,
        id: `properties.align-content.${first.value}`,
        index,
        name: `"${first.value}" value specified as align-content`,
        node: parent,
      });
    }
  }

  for (const node of nodes) {
    if (node.type !== 'word') {
      continue;
    }

    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    switch (node.value) {
      case 'baseline': {
        features.push({
          endIndex,
          id: `properties.align-content.baseline`,
          index,
          name: `"${node.value}" value specified as align-content`,
          node: parent,
        });
        break;
      }
      case 'space-evenly': {
        features.push({
          endIndex,
          id: `properties.align-content.space-evenly`,
          index,
          name: `"${node.value}" value specified as align-content`,
          node: parent,
        });
        break;
      }
      case 'start':
      case 'end': {
        features.push({
          endIndex,
          id: `properties.align-content.${node.value}`,
          index,
          name: `"${node.value}" value specified as align-content`,
          node: parent,
        });
        break;
      }
      case 'stretch': {
        features.push({
          endIndex,
          id: `properties.align-content.stretch`,
          index,
          name: `"${node.value}" value specified as align-content`,
          node: parent,
        });
        break;
      }
    }
  }

  return features;
}

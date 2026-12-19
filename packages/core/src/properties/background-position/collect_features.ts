import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-position') {
    return [];
  }

  const features: Feature[] = [];

  const bgPositionList: import('~/value_parser').Node[][] = [[]];

  {
    let isAfterSlash = false;
    for (const node of nodes) {
      if (node.type === 'div' && node.value === ',') {
        bgPositionList.push([]);
        isAfterSlash = false;
      } else if (node.type === 'div' && node.value === '/') {
        isAfterSlash = true;
      } else if (!isAfterSlash) {
        const bgPosition = bgPositionList.at(-1);
        bgPosition?.push(node);
      }
    }
  }

  const offset = parent.valueStartIndex;

  if (bgPositionList.length >= 2) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.background-position.multiple_backgrounds`,
      index,
      name: `Multiple backgrounds`,
      node: parent,
    });
  }

  return features;
}

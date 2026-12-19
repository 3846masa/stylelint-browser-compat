import type { Feature } from '~/types';
import { unit } from '~/value_parser';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'box-shadow') {
    return [];
  }

  const features: Feature[] = [];

  const boxShadowList: import('~/value_parser').Node[][] = [[]];

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      boxShadowList.push([]);
    } else {
      const boxShadow = boxShadowList.at(-1);
      boxShadow?.push(node);
    }
  }

  const offset = parent.valueStartIndex;

  if (boxShadowList.length >= 2) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.box-shadow.multiple_shadows`,
      index,
      name: `Multiple shadows`,
      node: parent,
    });
  }

  for (const boxShadow of boxShadowList) {
    const words = boxShadow.filter((node): node is import('~/value_parser').WordNode => node.type === 'word');

    const inset = words.find((word) => word.value === 'inset');
    if (inset != null) {
      features.push({
        endIndex: offset + inset.sourceEndIndex,
        id: `properties.box-shadow.inset`,
        index: offset + inset.sourceIndex,
        name: `"inset" value specified as box-shadow`,
        node: parent,
      });
    }

    // The spread radius is the fourth length; colors and other keywords may
    // appear anywhere in the layer, so do not rely on a fixed node index.
    const spread = words.filter((word) => unit(word.value) !== false)[3];
    if (spread != null) {
      features.push({
        endIndex: offset + spread.sourceEndIndex,
        id: `properties.box-shadow.spread_radius`,
        index: offset + spread.sourceIndex,
        name: `Spread radius value specified as box-shadow`,
        node: parent,
      });
    }
  }

  return features;
}

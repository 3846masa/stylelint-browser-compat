import {
  collectFeatures as collectPropertiesBackgroundImageSvgImagesFeatures,
  collectFeatures as collectPropertiesBackgroundImageSvgImagesFeatures2,
} from '~/properties/background-image/svg_images/collect_features';
import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-image') {
    return [];
  }

  const featureGroups: Feature[][] = [];
  const features: Feature[] = [];

  const offset = parent.valueStartIndex;
  let isMultipleBackground = false;

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      isMultipleBackground = true;
      continue;
    }
    if (node.type !== 'function') {
      continue;
    }

    const funcName = node.value.replace(/^-(webkit|moz|ms|o)-/, '');

    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    switch (funcName) {
      case 'element': {
        features.push({
          endIndex,
          id: `properties.background-image.element`,
          index,
          name: `"element()" function specified as background-image`,
          node: parent,
        });
        break;
      }
      case 'conic-gradient':
      case 'linear-gradient':
      case 'radial-gradient':
      case 'repeating-conic-gradient':
      case 'repeating-linear-gradient':
      case 'repeating-radial-gradient': {
        features.push({
          endIndex,
          id: `properties.background-image.gradients`,
          index,
          name: `Gradient function specified as background-image`,
          node: parent,
        });
        break;
      }
      case 'image-set': {
        features.push({
          endIndex,
          id: `properties.background-image.image-set`,
          index,
          name: `"image-set()" function specified as background-image`,
          node: parent,
        });
        featureGroups.push(collectPropertiesBackgroundImageSvgImagesFeatures({ nodes: node.nodes, parent }));
        break;
      }
      case 'url': {
        featureGroups.push(collectPropertiesBackgroundImageSvgImagesFeatures2({ nodes: [node], parent }));
        break;
      }
    }
  }

  if (isMultipleBackground) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.background-image.multiple_backgrounds`,
      index,
      name: `Multiple backgrounds`,
      node: parent,
    });
  }

  return [...features, ...featureGroups.flat()];
}

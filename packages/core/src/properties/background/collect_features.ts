import { collectFeatures as collectPropertiesBackgroundBackgroundClipFeatures } from '~/properties/background/background-clip/collect_features';
import { collectFeatures as collectPropertiesBackgroundBackgroundOriginFeatures } from '~/properties/background/background-origin/collect_features';
import { collectFeatures as collectPropertiesBackgroundBackgroundSizeFeatures } from '~/properties/background/background-size/collect_features';
import { collectFeatures as collectPropertiesBackgroundMultipleBackgroundsFeatures } from '~/properties/background/multiple_backgrounds/collect_features';
import { collectFeatures as collectPropertiesBackgroundAttachmentFeatures } from '~/properties/background-attachment/collect_features';
import { collectFeatures as collectPropertiesBackgroundImageFeatures } from '~/properties/background-image/collect_features';
import { collectFeatures as collectPropertiesBackgroundPositionFeatures } from '~/properties/background-position/collect_features';
import { collectFeatures as collectPropertiesBackgroundRepeatFeatures } from '~/properties/background-repeat/collect_features';
import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background') {
    return [];
  }

  const featureGroups: Feature[][] = [];

  const bgLayerList: import('~/value_parser').Node[][] = [[]];

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      bgLayerList.push([]);
    } else {
      const bgLayer = bgLayerList.at(-1);
      bgLayer?.push(node);
    }
  }

  featureGroups.push(collectPropertiesBackgroundMultipleBackgroundsFeatures({ nodes, parent }));
  featureGroups.push(collectPropertiesBackgroundBackgroundSizeFeatures({ bgLayerList, parent }));
  featureGroups.push(collectPropertiesBackgroundBackgroundClipFeatures({ bgLayerList, parent }));
  featureGroups.push(collectPropertiesBackgroundBackgroundOriginFeatures({ bgLayerList, parent }));

  for (const bgLayer of bgLayerList) {
    featureGroups.push(collectPropertiesBackgroundAttachmentFeatures({ nodes: bgLayer, parent }));
    featureGroups.push(collectPropertiesBackgroundImageFeatures({ nodes: bgLayer, parent }));
    featureGroups.push(collectPropertiesBackgroundPositionFeatures({ nodes: bgLayer, parent }));
    featureGroups.push(collectPropertiesBackgroundRepeatFeatures({ nodes: bgLayer, parent }));
  }

  const features = featureGroups.flat();

  return features;
}

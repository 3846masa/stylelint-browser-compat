import type { Feature } from '~/types';
import { collectFeatures as collectTypesImageGradientColorStopFeatures } from '~/types/image/gradient/__color-stop/collect_features';
import { collectFeatures as collectTypesImageGradientInterpolationFeatures } from '~/types/image/gradient/__interpolation/collect_features';
import { collectFeatures as collectTypesImageGradientConicGradientDoublepositionFeatures } from '~/types/image/gradient/conic-gradient/doubleposition/collect_features';

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'conic-gradient' && funcName !== 'repeating-conic-gradient') {
    return [];
  }

  const featureGroups: Feature[][] = [];

  featureGroups.push(collectTypesImageGradientInterpolationFeatures({ gradientName: funcName, node, parent }));

  const colorStopList: import('~/value_parser').Node[][] = [[]];

  for (const chlid of node.nodes) {
    if (chlid.type === 'div' && chlid.value === ',') {
      colorStopList.push([]);
    } else {
      const colorStop = colorStopList.at(-1);
      colorStop?.push(chlid);
    }
  }

  for (const colorStop of colorStopList) {
    featureGroups.push(collectTypesImageGradientConicGradientDoublepositionFeatures({ colorStop, node, parent }));
    featureGroups.push(collectTypesImageGradientColorStopFeatures({ colorStop, parent }));
  }

  const features = featureGroups.flat();
  return features;
}

import type { Feature } from '~/types';
import { collectFeatures as collectTypesImageGradientColorStopFeatures } from '~/types/image/gradient/__color-stop/collect_features';
import { collectFeatures as collectTypesImageGradientInterpolationFeatures } from '~/types/image/gradient/__interpolation/collect_features';
import { collectFeatures as collectTypesImageGradientRadialGradientAtFeatures } from '~/types/image/gradient/__radial-gradient/at/collect_features';
import { collectFeatures as collectTypesImageGradientRadialGradientDoublepositionFeatures } from '~/types/image/gradient/__radial-gradient/doubleposition/collect_features';
import { collectFeatures as collectTypesImageGradientRadialGradientInterpolationHintsFeatures } from '~/types/image/gradient/__radial-gradient/interpolation_hints/collect_features';

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'radial-gradient' && funcName !== 'repeating-radial-gradient') {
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

  for (const [colorStopIndex, colorStop] of colorStopList.entries()) {
    featureGroups.push(collectTypesImageGradientRadialGradientDoublepositionFeatures({ colorStop, node, parent }));
    featureGroups.push(collectTypesImageGradientColorStopFeatures({ colorStop, parent }));
    featureGroups.push(
      collectTypesImageGradientRadialGradientInterpolationHintsFeatures({ colorStop, colorStopIndex, node, parent }),
    );
    featureGroups.push(collectTypesImageGradientRadialGradientAtFeatures({ colorStop, colorStopIndex, node, parent }));
  }

  const features = featureGroups.flat();
  return features;
}

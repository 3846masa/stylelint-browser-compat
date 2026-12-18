import type { Feature } from '~/types';
import { collectFeatures as collectTypesImageGradientColorStopFeatures } from '~/types/image/gradient/__color-stop/collect_features';
import { collectFeatures as collectTypesImageGradientInterpolationFeatures } from '~/types/image/gradient/__interpolation/collect_features';
import { collectFeatures as collectTypesImageGradientLinearGradientDoublepositionFeatures } from '~/types/image/gradient/__linear-gradient/doubleposition/collect_features';
import { collectFeatures as collectTypesImageGradientLinearGradientInterpolationHintsFeatures } from '~/types/image/gradient/__linear-gradient/interpolation_hints/collect_features';
import { collectFeatures as collectTypesImageGradientLinearGradientToFeatures } from '~/types/image/gradient/__linear-gradient/to/collect_features';
import { collectFeatures as collectTypesImageGradientLinearGradientUnitless0AngleFeatures } from '~/types/image/gradient/__linear-gradient/unitless_0_angle/collect_features';

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'linear-gradient' && funcName !== 'repeating-linear-gradient') {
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
    featureGroups.push(collectTypesImageGradientLinearGradientDoublepositionFeatures({ colorStop, node, parent }));
    featureGroups.push(collectTypesImageGradientColorStopFeatures({ colorStop, parent }));
    featureGroups.push(
      collectTypesImageGradientLinearGradientInterpolationHintsFeatures({ colorStop, colorStopIndex, node, parent }),
    );
    featureGroups.push(collectTypesImageGradientLinearGradientToFeatures({ colorStop, node, parent }));
    featureGroups.push(
      collectTypesImageGradientLinearGradientUnitless0AngleFeatures({ colorStop, colorStopIndex, node, parent }),
    );
  }

  const features = featureGroups.flat();
  return features;
}

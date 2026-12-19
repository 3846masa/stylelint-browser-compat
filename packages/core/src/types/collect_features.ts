import { functionNameMap } from './function_name_map';
import { unitNameMap } from './unit_name_map';
import { valueNameMap } from './value_name_map';

import { getCaseInsensitive } from '~/map_utils';
import type { Feature } from '~/types';
import { collectFeatures as collectTypesFunctionFeatures } from '~/types/__function/collect_features';
import { collectFeatures as collectTypesColorRgbHexadecimalNotationFeatures } from '~/types/color/rgb_hexadecimal_notation/collect_features';
import { collectFeatures as collectTypesColorSystemColorFeatures } from '~/types/color/system-color/collect_features';
import { collectFeatures as collectTypesCornerShapeValueFeatures } from '~/types/corner-shape-value/collect_features';
import { collectFeatures as collectTypesNumberScientificNotationFeatures } from '~/types/number/scientific_notation/collect_features';
import { collectFeatures as collectTypesOverflowFeatures } from '~/types/overflow/collect_features';
import { collectFeatures as collectTypesPositionFeatures } from '~/types/position/collect_features';
import { collectFeatures as collectTypesRatioFeatures } from '~/types/ratio/collect_features';
import { collectFeatures as collectTypesTextEdgeFeatures } from '~/types/text-edge/collect_features';
import { collectFeatures as collectTypesTimelineRangeNameFeatures } from '~/types/timeline-range-name/collect_features';
import { unit as parseUnit, walk } from '~/value_parser';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

/**
 * Properties that accept arbitrary identifiers. Applying the global value
 * map there (e.g. `color` -> `<blend-mode>`) produces false positives.
 */
const FREE_FORM_IDENT_PROPERTIES = new Set([
  'animation',
  'animation-name',
  'container-name',
  'counter-increment',
  'counter-reset',
  'counter-set',
  'font-family',
  'font-palette',
  'grid-area',
  'grid-column',
  'grid-row',
  'list-style-type',
  'page',
  'transition',
  'transition-property',
  'view-transition-name',
  'will-change',
]);

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const featureGroups: Feature[][] = [];
  const features: Feature[] = [];

  const offset = parent.valueStartIndex;
  const normalizedProp = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');

  featureGroups.push(collectTypesRatioFeatures({ nodes, parent }));
  featureGroups.push(collectTypesPositionFeatures({ nodes, parent }));
  featureGroups.push(collectTypesOverflowFeatures({ nodes, parent }));
  featureGroups.push(collectTypesCornerShapeValueFeatures({ nodes, parent }));
  featureGroups.push(collectTypesTextEdgeFeatures({ nodes, parent }));
  featureGroups.push(collectTypesTimelineRangeNameFeatures({ nodes, parent }));

  walk(nodes, (node) => {
    if (node.type === 'function') {
      const functionName = node.value;
      const [vendorPrefix] = /^-(?:ms|o|webkit|moz)-/.exec(functionName) ?? [];
      const featureId = getCaseInsensitive(functionNameMap, functionName);

      if (featureId != null) {
        const index = offset + node.sourceIndex;
        const endIndex = offset + node.sourceEndIndex;

        features.push({
          endIndex,
          id: featureId,
          index,
          name: `"${node.rawValue}()" function`,
          node: parent,
          ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
        });
      } else {
        const strippedFunctionName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
        const prefixedFeatureId = getCaseInsensitive(functionNameMap, strippedFunctionName);

        if (prefixedFeatureId != null) {
          const index = offset + node.sourceIndex;
          const endIndex = offset + node.sourceEndIndex;

          features.push({
            endIndex,
            id: prefixedFeatureId,
            index,
            name: `"${node.rawValue}()" function`,
            node: parent,
            ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
          });
        }
      }

      featureGroups.push(
        collectTypesFunctionFeatures({
          functionName: node.value.replace(/^-(?:ms|o|webkit|moz)-/, ''),
          node,
          parent,
        }),
      );
    }

    if (node.type === 'word') {
      const dimension = parseUnit(node.value);

      if (dimension !== false) {
        const featureId = getCaseInsensitive(unitNameMap, dimension.unit);

        if (featureId != null) {
          const index = offset + node.sourceIndex + dimension.number.length;
          const endIndex = offset + node.sourceEndIndex;

          features.push({
            endIndex,
            id: featureId,
            index,
            name: `"${dimension.unit}" unit`,
            node: parent,
          });
        }

        featureGroups.push(collectTypesNumberScientificNotationFeatures({ dimension, node, parent }));
      } else {
        featureGroups.push(collectTypesColorSystemColorFeatures({ node, parent }));

        const featureId = FREE_FORM_IDENT_PROPERTIES.has(normalizedProp)
          ? null
          : getCaseInsensitive(valueNameMap, node.value);

        if (featureId != null) {
          const index = offset + node.sourceIndex;
          const endIndex = offset + node.sourceEndIndex;

          features.push({
            endIndex,
            id: featureId,
            index,
            name: `"${node.rawValue}" value`,
            node: parent,
          });
        }

        if (/^#[0-9A-Fa-f]{3,8}$/.test(node.value)) {
          featureGroups.push(collectTypesColorRgbHexadecimalNotationFeatures({ node, parent }));
        }
      }
    }
  });

  return [...features, ...featureGroups.flat()];
}

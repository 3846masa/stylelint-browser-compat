import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';
import { collectFeatures as collectTypesAttrFeatures } from '~/types/attr/collect_features';
import { collectFeatures as collectTypesBasicShapeCircleFeatures } from '~/types/basic-shape/__circle/collect_features';
import { collectFeatures as collectTypesBasicShapeContextFeatures } from '~/types/basic-shape/__context/collect_features';
import { collectFeatures as collectTypesCalcFeatures } from '~/types/calc/collect_features';
import { collectFeatures as collectTypesColorAlphaParameterFeatures } from '~/types/color/__alpha_parameter/collect_features';
import { collectFeatures as collectTypesColorFloatValuesFeatures } from '~/types/color/__float_values/collect_features';
import { collectFeatures as collectTypesColorRelativeSyntaxFeatures } from '~/types/color/__relative_syntax/collect_features';
import { collectFeatures as collectTypesColorSpaceSeparatedParametersFeatures } from '~/types/color/__space_separated_parameters/collect_features';
import { collectFeatures as collectTypesEasingFunctionStepsJumpFeatures } from '~/types/easing-function/steps/jump/collect_features';
import { collectFeatures as collectTypesImageGradientLinearGradientFeatures } from '~/types/image/gradient/__linear-gradient/collect_features';
import { collectFeatures as collectTypesImageGradientRadialGradientFeatures } from '~/types/image/gradient/__radial-gradient/collect_features';
import { collectFeatures as collectTypesImageGradientConicGradientFeatures } from '~/types/image/gradient/conic-gradient/collect_features';
import { collectFeatures as collectTypesRayFeatures } from '~/types/ray/collect_features';
import { unit as parseUnit } from '~/value_parser';

function offset(parent: import('~/document').Declaration, index: number): number {
  return parent.valueStartIndex + index;
}

type Params = {
  functionName: string;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ functionName, node, parent }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  featureGroups.push(collectTypesColorRelativeSyntaxFeatures({ functionName, node, parent }));
  featureGroups.push(collectTypesBasicShapeContextFeatures({ functionName, node, parent }));
  featureGroups.push(collectTypesBasicShapeCircleFeatures({ functionName, node, parent }));

  if (functionName.startsWith('--') && getCompatIdentifier('types.dashed-function') != null) {
    featureGroups.push([
      {
        endIndex: offset(parent, node.sourceEndIndex),
        id: `types.dashed-function`,
        index: offset(parent, node.sourceIndex),
        name: `"${functionName}()" custom function`,
        node: parent,
      },
    ]);
  }

  if (functionName === 'mod' || functionName === 'round') {
    const units = new Set<string>();
    for (const child of node.nodes) {
      if (child.type !== 'word') continue;
      const dimension = parseUnit(child.value);
      if (dimension !== false && dimension.unit !== '') units.add(dimension.unit.toLowerCase());
    }
    const id = `types.${functionName === 'mod' ? 'mod' : 'round'}.mixed_type_parameters`;
    if (units.size >= 2 && getCompatIdentifier(id) != null) {
      featureGroups.push([
        {
          endIndex: offset(parent, node.sourceEndIndex),
          id,
          index: offset(parent, node.sourceIndex),
          name: `mixed type parameters for ${functionName}()`,
          node: parent,
        },
      ]);
    }
  }

  if (functionName === 'sign') {
    const hasDivision = node.nodes.some(
      (child) => (child.type === 'div' && child.value === '/') || (child.type === 'word' && child.value === '/'),
    );
    const id = `types.sign.typed_division_produces_unitless_number`;
    if (hasDivision && getCompatIdentifier(id) != null) {
      featureGroups.push([
        {
          endIndex: offset(parent, node.sourceEndIndex),
          id,
          index: offset(parent, node.sourceIndex),
          name: `typed division in sign()`,
          node: parent,
        },
      ]);
    }
  }

  switch (functionName) {
    case 'attr': {
      featureGroups.push(collectTypesAttrFeatures({ node, parent }));
      break;
    }
    case 'calc': {
      featureGroups.push(collectTypesCalcFeatures({ node, parent }));
      break;
    }
    case 'hsl': {
      featureGroups.push(collectTypesColorAlphaParameterFeatures({ node, parent }));
      featureGroups.push(collectTypesColorSpaceSeparatedParametersFeatures({ node, parent }));
      break;
    }
    case 'hsla': {
      featureGroups.push(collectTypesColorSpaceSeparatedParametersFeatures({ node, parent }));
      break;
    }
    case 'rgb': {
      featureGroups.push(collectTypesColorAlphaParameterFeatures({ node, parent }));
      featureGroups.push(collectTypesColorSpaceSeparatedParametersFeatures({ node, parent }));
      featureGroups.push(collectTypesColorFloatValuesFeatures({ node, parent }));
      break;
    }
    case 'rgba': {
      featureGroups.push(collectTypesColorSpaceSeparatedParametersFeatures({ node, parent }));
      featureGroups.push(collectTypesColorFloatValuesFeatures({ node, parent }));
      break;
    }
    case 'steps': {
      featureGroups.push(collectTypesEasingFunctionStepsJumpFeatures({ node, parent }));
      break;
    }
    case 'conic-gradient':
    case 'repeating-conic-gradient': {
      featureGroups.push(collectTypesImageGradientConicGradientFeatures({ node, parent }));
      break;
    }
    case 'linear-gradient':
    case 'repeating-linear-gradient': {
      featureGroups.push(collectTypesImageGradientLinearGradientFeatures({ node, parent }));
      break;
    }
    case 'radial-gradient':
    case 'repeating-radial-gradient': {
      featureGroups.push(collectTypesImageGradientRadialGradientFeatures({ node, parent }));
      break;
    }
    case 'ray': {
      featureGroups.push(collectTypesRayFeatures({ node, parent }));
      break;
    }
    case 'env': {
      const features: Feature[] = [];
      for (const child of node.nodes) {
        if (child.type !== 'word') continue;
        const id = `types.env.${child.value.toLowerCase()}`;
        if (getCompatIdentifier(id) == null) continue;
        features.push({
          endIndex: offset(parent, child.sourceEndIndex),
          id,
          index: offset(parent, child.sourceIndex),
          name: `"${child.rawValue}" environment variable`,
          node: parent,
        });
      }
      featureGroups.push(features);
      break;
    }
    case 'url': {
      const features: Feature[] = [];
      for (const child of node.nodes) {
        if (child.type !== 'function') continue;
        const name = child.value.toLowerCase();
        if (!['cross-origin', 'integrity', 'referrer-policy'].includes(name)) continue;
        const id = `types.url.${name}`;
        if (getCompatIdentifier(id) == null) continue;
        features.push({
          endIndex: offset(parent, child.sourceEndIndex),
          id,
          index: offset(parent, child.sourceIndex),
          name: `"${name}()" modifier for url()`,
          node: parent,
        });
      }
      featureGroups.push(features);
      break;
    }
    case 'progress': {
      const features: Feature[] = [];
      for (const child of node.nodes) {
        if (child.type !== 'word' || child.value.toLowerCase() !== 'no-clamp') continue;
        const id = `types.progress.no-clamp`;
        if (getCompatIdentifier(id) == null) continue;
        features.push({
          endIndex: offset(parent, child.sourceEndIndex),
          id,
          index: offset(parent, child.sourceIndex),
          name: `"no-clamp" keyword for progress()`,
          node: parent,
        });
      }
      featureGroups.push(features);
      break;
    }
    case 'random': {
      const features: Feature[] = [];
      for (const child of node.nodes) {
        if (child.type !== 'word') continue;
        const keyword = child.value.toLowerCase();
        const key =
          keyword === 'auto'
            ? 'auto'
            : keyword === 'fixed'
              ? 'fixed'
              : keyword === 'by'
                ? 'step'
                : keyword.startsWith('--')
                  ? 'dashed-ident'
                  : void 0;
        if (key == null) continue;
        const id = `types.random.${key}`;
        if (getCompatIdentifier(id) == null) continue;
        features.push({
          endIndex: offset(parent, child.sourceEndIndex),
          id,
          index: offset(parent, child.sourceIndex),
          name: `"${child.rawValue}" argument for random()`,
          node: parent,
        });
      }
      featureGroups.push(features);
      break;
    }
    case 'if': {
      const features: Feature[] = [];
      for (const child of node.nodes) {
        if (child.type !== 'function' || child.value.toLowerCase() !== 'style') continue;
        const id = `types.if.style`;
        if (getCompatIdentifier(id) != null) {
          features.push({
            endIndex: offset(parent, child.sourceEndIndex),
            id,
            index: offset(parent, child.sourceIndex),
            name: `style() query in if()`,
            node: parent,
          });
        }
        const hasRange = child.nodes.some(
          (grandchild) => grandchild.type === 'word' && ['>', '<', '>=', '<='].includes(grandchild.value),
        );
        if (hasRange && getCompatIdentifier(`types.if.style.range_syntax`) != null) {
          features.push({
            endIndex: offset(parent, child.sourceEndIndex),
            id: `types.if.style.range_syntax`,
            index: offset(parent, child.sourceIndex),
            name: `range syntax in style() query`,
            node: parent,
          });
        }
      }
      featureGroups.push(features);
      break;
    }
    case 'anchor-size': {
      const prop = parent.prop.toLowerCase();
      if (
        /(?:^|-)(?:inset|margin)(?:$|-)/.test(prop) &&
        getCompatIdentifier(`types.anchor-size.inset_margin`) != null
      ) {
        featureGroups.push([
          {
            endIndex: offset(parent, node.sourceEndIndex),
            id: `types.anchor-size.inset_margin`,
            index: offset(parent, node.sourceIndex),
            name: `anchor-size() in inset or margin`,
            node: parent,
          },
        ]);
      }
      break;
    }
  }

  const features = featureGroups.flat();
  return features;
}

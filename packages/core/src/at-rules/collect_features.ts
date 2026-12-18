import { atRulesNameSet } from '~/at-rules/at_rules_name_set';
import { collectFeatures as collectAtRulesContainerFeatures } from '~/at-rules/container/collect_features';
import { collectFeatures as collectAtRulesCounterStyleFeatures } from '~/at-rules/counter-style/collect_features';
import { collectFeatures as collectAtRulesDocumentFeatures } from '~/at-rules/document/collect_features';
import { collectFeatures as collectAtRulesFontFaceFeatures } from '~/at-rules/font-face/collect_features';
import { collectFeatures as collectAtRulesFontFeatureValuesFeatures } from '~/at-rules/font-feature-values/collect_features';
import { collectFeatures as collectAtRulesFontPaletteValuesFeatures } from '~/at-rules/font-palette-values/collect_features';
import { collectFeatures as collectAtRulesImportFeatures } from '~/at-rules/import/collect_features';
import { collectFeatures as collectAtRulesKeyframesFeatures } from '~/at-rules/keyframes/collect_features';
import { collectFeatures as collectAtRulesMediaFeatures } from '~/at-rules/media/collect_features';
import { collectFeatures as collectAtRulesPageFeatures } from '~/at-rules/page/collect_features';
import { collectFeatures as collectAtRulesPropertyFeatures } from '~/at-rules/property/collect_features';
import { collectFeatures as collectAtRulesSupportsFeatures } from '~/at-rules/supports/collect_features';
import type { CollectChildren, Feature } from '~/types';

type Params = {
  collectChildren: CollectChildren;
  context?: import('~/types').CollectContext | undefined;
  ignoreFeatures: Set<string>;
  node: import('~/document').AtRule;
};

/**
 * At-rules whose block contains style rules and should be walked like the
 * document root. `@media` and `@document` recurse in their own collectors
 * because they also adjust the layout context.
 */
const GROUP_RULE_AT_RULES = new Set(['container', 'layer', 'scope', 'starting-style', 'supports']);

/**
 * At-rules whose block is not a plain container of style rules. Unknown
 * at-rules (e.g. preprocessor constructs) are walked when they contain rules.
 */
const HANDLED_AT_RULES = new Set([
  'counter-style',
  'document',
  'font-face',
  'font-feature-values',
  'font-palette-values',
  'import',
  'keyframes',
  'media',
  'page',
  'property',
  ...GROUP_RULE_AT_RULES,
]);

export function collectFeatures({ collectChildren, context, ignoreFeatures, node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  const [vendorPrefix] = /^-(?:webkit|moz|ms|o)-/.exec(node.name) ?? [];
  const name = vendorPrefix == null ? node.name : node.name.slice(vendorPrefix.length);

  if (atRulesNameSet.has(name)) {
    featureGroups.push([
      {
        endIndex: `@${node.name}`.length,
        id: `at-rules.${name}`,
        index: 0,
        name: `"@${node.name}" at rules`,
        node,
        ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
      },
    ]);
  }

  switch (name) {
    case 'container': {
      featureGroups.push(collectAtRulesContainerFeatures({ node }));
      break;
    }
    case 'counter-style': {
      featureGroups.push(collectAtRulesCounterStyleFeatures({ node }));
      break;
    }
    case 'document': {
      featureGroups.push(collectAtRulesDocumentFeatures({ collectChildren, context, ignoreFeatures, node }));
      break;
    }
    case 'font-face': {
      featureGroups.push(collectAtRulesFontFaceFeatures({ node }));
      break;
    }
    case 'font-feature-values': {
      featureGroups.push(collectAtRulesFontFeatureValuesFeatures({ node }));
      break;
    }
    case 'font-palette-values': {
      featureGroups.push(collectAtRulesFontPaletteValuesFeatures({ node }));
      break;
    }
    case 'import': {
      featureGroups.push(collectAtRulesImportFeatures({ node }));
      break;
    }
    case 'keyframes': {
      featureGroups.push(collectAtRulesKeyframesFeatures({ context, node }));
      break;
    }
    case 'media': {
      featureGroups.push(collectAtRulesMediaFeatures({ collectChildren, context, ignoreFeatures, node }));
      break;
    }
    case 'page': {
      featureGroups.push(collectAtRulesPageFeatures({ context, node }));
      break;
    }
    case 'property': {
      featureGroups.push(collectAtRulesPropertyFeatures({ node }));
      break;
    }
    case 'supports': {
      featureGroups.push(collectAtRulesSupportsFeatures({ node }));
      break;
    }
  }

  if (GROUP_RULE_AT_RULES.has(name)) {
    featureGroups.push(collectChildren({ container: node, context, ignoreFeatures }));
  } else if (!HANDLED_AT_RULES.has(name)) {
    const containsRules = node.nodes?.some((child) => child.type === 'rule' || child.type === 'atrule') ?? false;
    if (containsRules) {
      featureGroups.push(collectChildren({ container: node, context, ignoreFeatures }));
    }
  }

  const features = featureGroups.flat();
  return features;
}

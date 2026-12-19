import { descriptorNameSet } from '~/at-rules/page/descriptor_name_set';
import { collectFeatures as collectAtRulesPageSizeFeatures } from '~/at-rules/page/size/collect_features';
import { collectFeatures as collectPropertiesFeatures } from '~/properties/collect_features';
import type { CollectContext, Feature } from '~/types';
import { collectFeatures as collectTypesFeatures } from '~/types/collect_features';
import valueParser from '~/value_parser';

type Params = {
  context?: CollectContext | undefined;
  node: import('~/document').AtRule;
};

export function collectFeatures({ context, node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  node.walkDecls((delc) => {
    const [vendorPrefix] = /^-(webkit|moz|ms|o)-/.exec(delc.prop) ?? [];

    if (descriptorNameSet.has(delc.prop)) {
      featureGroups.push([
        {
          endIndex: delc.prop.length,
          id: `at-rules.page.${delc.prop}`,
          index: 0,
          name: `"${delc.prop}" descriptor of the @page`,
          node: delc,
        },
      ]);
    } else if (vendorPrefix != null) {
      const name = delc.prop.replace(vendorPrefix, '');

      if (descriptorNameSet.has(name)) {
        featureGroups.push([
          {
            endIndex: delc.prop.length,
            id: `at-rules.page.${name}`,
            index: 0,
            name: `"${name}" descriptor of the @page`,
            node: delc,
            prefix: vendorPrefix,
          },
        ]);
      }
    }

    const valueRoot = valueParser(delc.valueNode);

    if (delc.prop === 'size') {
      featureGroups.push(collectAtRulesPageSizeFeatures({ nodes: valueRoot.nodes, parent: delc }));
    }

    featureGroups.push(collectPropertiesFeatures({ context: { ...context, paged: true }, node: delc, valueRoot }));

    featureGroups.push(collectTypesFeatures({ nodes: valueRoot.nodes, parent: delc }));
  });

  const features: Feature[] = featureGroups.flat();
  return features;
}

import { descriptorNameSet } from '~/at-rules/property/descriptor_name_set';
import type { Feature } from '~/types';
import { collectFeatures as collectTypesFeatures } from '~/types/collect_features';
import valueParser from '~/value_parser';

type Params = {
  node: import('~/document').AtRule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  node.walkDecls((delc) => {
    const [vendorPrefix] = /^-(webkit|moz|ms|o)-/.exec(delc.prop) ?? [];

    if (descriptorNameSet.has(delc.prop)) {
      featureGroups.push([
        {
          endIndex: delc.prop.length,
          id: `at-rules.property.${delc.prop}`,
          index: 0,
          name: `"${delc.prop}" descriptor of the @property`,
          node: delc,
        },
      ]);
    } else if (vendorPrefix != null) {
      const name = delc.prop.replace(vendorPrefix, '');

      if (descriptorNameSet.has(name)) {
        featureGroups.push([
          {
            endIndex: delc.prop.length,
            id: `at-rules.property.${name}`,
            index: 0,
            name: `"${name}" descriptor of the @property`,
            node: delc,
            prefix: vendorPrefix,
          },
        ]);
      }
    }

    const valueRoot = valueParser(delc.valueNode);

    featureGroups.push(collectTypesFeatures({ nodes: valueRoot.nodes, parent: delc }));
  });

  const features: Feature[] = featureGroups.flat();
  return features;
}

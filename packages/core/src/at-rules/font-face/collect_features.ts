import { collectFeatures as collectAtRulesFontFaceFontTypeFeatures } from '~/at-rules/font-face/__font_type/collect_features';
import { descriptorNameSet } from '~/at-rules/font-face/descriptor_name_set';
import type { Feature } from '~/types';
import valueParser from '~/value_parser';

type Params = {
  node: import('~/document').AtRule;
};

const OPEN_TYPE_TECH_LIST = [
  { id: 'OpenType_CBDT_CBLC', keyword: 'color-cbdt', name: `OpenType CBDT and CBLC rendering` },
  { id: 'OpenType_CBDT_CBLC', keyword: 'color-cblc', name: `OpenType CBDT and CBLC rendering` },
  { id: 'OpenType_COLRv0', keyword: 'color-colrv0', name: `OpenType COLRv0 rendering` },
  { id: 'OpenType_COLRv1', keyword: 'color-colrv1', name: `OpenType COLRv1 rendering` },
  { id: 'OpenType_SBIX', keyword: 'color-sbix', name: `OpenType SBIX rendering` },
  { id: 'OpenType_SVG', keyword: 'color-svg', name: `OpenType SVG rendering` },
];

export function collectFeatures({ node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  node.walkDecls((delc) => {
    const [vendorPrefix] = /^-(webkit|moz|ms|o)-/.exec(delc.prop) ?? [];

    if (descriptorNameSet.has(delc.prop)) {
      featureGroups.push([
        {
          endIndex: delc.prop.length,
          id: `at-rules.font-face.${delc.prop}`,
          index: 0,
          name: `"${delc.prop}" descriptor of the @font-face`,
          node: delc,
        },
      ]);
    } else if (vendorPrefix != null) {
      const name = delc.prop.replace(vendorPrefix, '');

      if (descriptorNameSet.has(name)) {
        featureGroups.push([
          {
            endIndex: delc.prop.length,
            id: `at-rules.font-face.${name}`,
            index: 0,
            name: `"${name}" descriptor of the @font-face`,
            node: delc,
            prefix: vendorPrefix,
          },
        ]);
      }
    }

    const valueRoot = valueParser(delc.valueNode);

    if (delc.prop === 'src') {
      const offset = delc.valueStartIndex;

      for (const valueNode of valueRoot.nodes) {
        if (valueNode.type === 'word') {
          featureGroups.push([
            {
              endIndex: offset + valueNode.sourceEndIndex,
              id: `at-rules.font-face.src.drop_invalid_item`,
              index: offset + valueNode.sourceIndex,
              name: `Invalid item in src is dropped`,
              node: delc,
            },
          ]);
          continue;
        }

        if (valueNode.type === 'function' && valueNode.value === 'url') {
          featureGroups.push(collectAtRulesFontFaceFontTypeFeatures({ node: valueNode, parent: delc }));
        }

        if (valueNode.type === 'function' && valueNode.value === 'format') {
          const index = offset + valueNode.sourceIndex;
          featureGroups.push([
            {
              endIndex: offset + valueNode.sourceEndIndex,
              id: `at-rules.font-face.src.format_keyword`,
              index,
              name: `format() keyword in src`,
              node: delc,
            },
          ]);

          for (const argument of valueNode.nodes) {
            if ((argument.type !== 'word' && argument.type !== 'string') || !/-variations$/i.test(argument.value)) {
              continue;
            }
            featureGroups.push([
              {
                endIndex: offset + argument.sourceEndIndex,
                id: `at-rules.font-face.src.format_variations`,
                index: offset + argument.sourceIndex,
                name: `format() variations keyword in src`,
                node: delc,
              },
            ]);
          }
        }

        if (valueNode.type === 'function' && valueNode.value === 'tech') {
          const index = offset + valueNode.sourceIndex;
          featureGroups.push([
            {
              endIndex: offset + valueNode.sourceEndIndex,
              id: `at-rules.font-face.src.tech_keyword`,
              index,
              name: `tech() keyword in src`,
              node: delc,
            },
          ]);

          for (const argument of valueNode.nodes) {
            if (argument.type !== 'word') {
              continue;
            }
            const keyword = argument.value.toLowerCase();
            const openType = OPEN_TYPE_TECH_LIST.find((item) => keyword.includes(item.keyword));
            if (openType == null) {
              continue;
            }
            featureGroups.push([
              {
                endIndex: offset + argument.sourceEndIndex,
                id: `at-rules.font-face.${openType.id}`,
                index: offset + argument.sourceIndex,
                name: openType.name,
                node: delc,
              },
            ]);
          }
        }
      }
    }
  });

  const features: Feature[] = featureGroups.flat();
  return features;
}

import selectorParser from '~/selector_parser';
import { collectFeatures as collectSelectorsAttributesFeatures } from '~/selectors/__attributes/collect_features';
import { collectFeatures as collectSelectorsClassesFeatures } from '~/selectors/__classes/collect_features';
import { collectFeatures as collectSelectorsCombinatorsFeatures } from '~/selectors/__combinators/collect_features';
import { collectFeatures as collectSelectorsIdsFeatures } from '~/selectors/__ids/collect_features';
import { collectFeatures as collectSelectorsPseudosFeatures } from '~/selectors/__pseudos/collect_features';
import { collectFeatures as collectSelectorsTagsFeatures } from '~/selectors/__tags/collect_features';
import { collectFeatures as collectSelectorsUniversalFeatures } from '~/selectors/__universal/collect_features';
import { collectFeatures as collectSelectorsLangArgumentListFeatures } from '~/selectors/lang/argument_list/collect_features';
import { collectFeatures as collectSelectorsLangWildcardsFeatures } from '~/selectors/lang/wildcards/collect_features';
import type { Feature } from '~/types';

type Params = {
  node: import('~/document').Rule;
};

export function collectFeatures({ node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  const prelude = node.prelude;

  // Selector list. The comma is not an AST node, so report it at the end of
  // the preceding selector instead of an index in a regenerated string.
  if (prelude.type === 'SelectorList') {
    let previousEnd: number | undefined;
    prelude.children.forEach((selector) => {
      if (previousEnd != null) {
        const selectorStart = selector.loc?.start.offset ?? previousEnd;
        const comma = node.source.indexOf(',', previousEnd);
        const position = comma >= 0 && comma < selectorStart ? comma : previousEnd;
        const index = position - node.startOffset;
        featureGroups.push([
          {
            endIndex: index + 1,
            id: `selectors.list`,
            index,
            name: `Selector list`,
            node,
          },
        ]);
      }
      previousEnd = selector.loc?.end.offset;
    });
  } else {
    const base = (prelude.loc?.start.offset ?? node.startOffset) - node.startOffset;
    featureGroups.push(
      Array.from(prelude.value.matchAll(/,/g)).map((matches) => ({
        endIndex: base + matches.index + 1,
        id: `selectors.list`,
        index: base + matches.index,
        name: `Selector list`,
        node,
      })),
    );
  }

  featureGroups.push(collectSelectorsLangArgumentListFeatures({ node }));
  featureGroups.push(collectSelectorsLangWildcardsFeatures({ node }));

  const selectorRoot =
    prelude.type === 'Raw' ? selectorParser().ast(prelude.value) : selectorParser().ast(prelude, node.startOffset);

  selectorRoot.walk((selectorNode) => {
    switch (selectorNode.type) {
      case 'combinator': {
        featureGroups.push(collectSelectorsCombinatorsFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'tag': {
        featureGroups.push(collectSelectorsTagsFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'id': {
        featureGroups.push(collectSelectorsIdsFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'class': {
        featureGroups.push(collectSelectorsClassesFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'attribute': {
        featureGroups.push(collectSelectorsAttributesFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'pseudo': {
        featureGroups.push(collectSelectorsPseudosFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'universal': {
        featureGroups.push(collectSelectorsUniversalFeatures({ node: selectorNode, parent: node }));
        break;
      }
      case 'nesting': {
        featureGroups.push([
          {
            endIndex: selectorNode.sourceEndIndex,
            id: `selectors.nesting`,
            index: selectorNode.sourceIndex,
            name: `Nesting selector`,
            node,
          },
        ]);
        break;
      }
    }
  });

  const features = featureGroups.flat();
  return features;
}

import { collectFeatures as collectPropertiesFeatures } from '~/properties/collect_features';
import type { CollectContext, Feature } from '~/types';
import { collectFeatures as collectTypesFeatures } from '~/types/collect_features';
import valueParser from '~/value_parser';

type Params = {
  context?: CollectContext | undefined;
  node: import('~/document').AtRule;
};

const NAMED_RANGES = new Set(['cover', 'contain', 'entry', 'exit', 'entry-crossing', 'exit-crossing']);

export function collectFeatures({ context, node }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  node.each((child) => {
    if (child.type !== 'rule') {
      return;
    }

    const prelude = child.prelude;
    if (prelude.type !== 'SelectorList') {
      return;
    }

    prelude.children.forEach((selector) => {
      if (selector.type !== 'Selector') {
        return;
      }
      selector.children.forEach((part) => {
        if (part.type !== 'TypeSelector') {
          return;
        }
        const range = part.name.toLowerCase();
        if (!NAMED_RANGES.has(range)) {
          return;
        }
        const index = (part.loc?.start.offset ?? 0) - child.startOffset;
        featureGroups.push([
          {
            endIndex: index + range.length,
            id: `at-rules.keyframes.named_range_keyframes`,
            index,
            name: `Named range keyframes`,
            node: child,
          },
        ]);
      });
    });
  });

  node.walkDecls((decl) => {
    const valueRoot = valueParser(decl.valueNode);

    featureGroups.push(collectPropertiesFeatures({ context: context ?? {}, node: decl, valueRoot }));
    featureGroups.push(collectTypesFeatures({ nodes: valueRoot.nodes, parent: decl }));

    if (decl.important != null) {
      featureGroups.push([
        {
          endIndex: decl.important.endIndex,
          id: `at-rules.keyframes.ignore_important_declarations`,
          index: decl.important.index,
          name: `"!important" declaration in @keyframes is ignored`,
          node: decl,
        },
      ]);
    }
  });

  return featureGroups.flat();
}

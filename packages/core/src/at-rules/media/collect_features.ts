import * as csstree from '@eslint/css-tree';

import { mediaFeatureNameMap } from './media_feature_name_map';
import { MEDIA_FEATURE_VALUE_LIST } from './media_feature_value_list';

import { assertAstNestingDepth } from '~/limits';
import { getCaseInsensitive } from '~/map_utils';
import type { CollectChildren, Feature } from '~/types';

type Params = {
  collectChildren: CollectChildren;
  context?: import('~/types').CollectContext | undefined;
  ignoreFeatures: Set<string>;
  node: import('~/document').AtRule;
};

// The published @eslint/css-tree types do not describe media query nodes, so
// only the fields used here are modelled structurally.
type Loc = { end: { offset: number }; start: { offset: number } };
type MediaNode = {
  left?: MediaNode | null;
  loc?: Loc | null;
  middle?: MediaNode | null;
  name?: string;
  right?: MediaNode | null;
  type: string;
  value?: unknown;
};
type MediaQueryLike = {
  condition?: { children: { forEach: (callback: (node: MediaNode) => void) => void } } | null;
  mediaType?: string | null;
  modifier?: string | null;
};
type MediaQueryListLike = {
  children: {
    forEach: (callback: (node: MediaQueryLike) => void) => void;
    some: (callback: (node: MediaQueryLike) => boolean) => boolean;
  };
};

function findFeatureName(node: MediaNode): null | { name: string; sourceIndex: number } {
  for (const part of [node.left, node.middle, node.right]) {
    if (part?.type === 'Identifier') {
      return { name: part.name ?? '', sourceIndex: part.loc?.start.offset ?? 0 };
    }
  }
  return null;
}

export function collectFeatures({ collectChildren, context, ignoreFeatures, node }: Params): Feature[] {
  const features: Feature[] = [];

  const prelude = node.prelude;
  if (prelude != null) {
    assertAstNestingDepth(prelude, 'CSS at-rule prelude');
  }
  const mediaAst =
    prelude?.type === 'AtrulePrelude' && prelude.children.first?.type === 'MediaQueryList'
      ? (prelude.children.first as unknown as MediaQueryListLike)
      : null;

  const relative = (offset: number): number => offset - node.startOffset;

  if (mediaAst != null) {
    mediaAst.children.forEach((mediaQuery) => {
      const condition = mediaQuery.condition;
      if (condition == null) {
        return;
      }

      condition.children.forEach((mediaNode) => {
        if (mediaNode.type !== 'Feature' && mediaNode.type !== 'FeatureRange') {
          return;
        }

        const mediaFeatureRangeContext = mediaNode.type === 'FeatureRange';

        let mediaFeature: null | { name: string; sourceIndex: number };
        if (mediaNode.type === 'FeatureRange') {
          mediaFeature = findFeatureName(mediaNode);
        } else {
          const featureLoc = mediaNode.loc;
          let sourceIndex = (featureLoc?.start.offset ?? 0) + 1;
          const name = mediaNode.name ?? '';
          if (featureLoc != null && name !== '') {
            const text = node.source.slice(featureLoc.start.offset, featureLoc.end.offset);
            const found = text.toLowerCase().indexOf(name.toLowerCase());
            if (found >= 0) {
              sourceIndex = featureLoc.start.offset + found;
            }
          }
          mediaFeature = { name, sourceIndex };
        }

        if (mediaNode.type === 'Feature' && mediaNode.value != null) {
          for (const item of MEDIA_FEATURE_VALUE_LIST) {
            if ((mediaNode.name ?? '').toLowerCase() !== item.feature) {
              continue;
            }
            csstree.walk(mediaNode.value as csstree.CssNode, (valueNode) => {
              if (valueNode.type !== 'Identifier' || valueNode.name.toLowerCase() !== item.value) {
                return;
              }
              const index = relative(valueNode.loc?.start.offset ?? 0);
              features.push({
                endIndex: index + valueNode.name.length,
                id: item.id,
                index,
                name: `"${item.value}" value of the "${item.feature}" media feature`,
                node,
              });
            });
          }
        }

        if (mediaFeature == null) {
          return;
        }

        const normalizedFeatureName = mediaFeature.name.toLowerCase();
        const [vendorPrefix] = /^-(webkit|moz|ms|o)-/.exec(normalizedFeatureName) ?? [];

        if (mediaFeatureRangeContext) {
          const parts = [mediaNode.left, mediaNode.middle, mediaNode.right].filter(
            (part): part is MediaNode & { loc: Loc } => part?.loc != null,
          );
          const start =
            parts.length === 0 ? (mediaNode.loc?.start.offset ?? 0) : Math.min(...parts.map((p) => p.loc.start.offset));
          const end =
            parts.length === 0 ? (mediaNode.loc?.end.offset ?? 0) : Math.max(...parts.map((p) => p.loc.end.offset));

          features.push({
            endIndex: relative(end),
            id: `at-rules.media.range_syntax`,
            index: relative(start),
            name: `Range syntax for media queries`,
            node,
          });
        }

        const featureId = getCaseInsensitive(mediaFeatureNameMap, normalizedFeatureName);
        if (featureId != null) {
          const index = relative(mediaFeature.sourceIndex);
          const endIndex = index + mediaFeature.name.length;

          features.push({
            endIndex,
            id: featureId,
            index,
            name: `"${mediaFeature.name}" media feature`,
            node,
            ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
          });
        } else if (vendorPrefix != null) {
          const mediaFeatureName = normalizedFeatureName.replace(vendorPrefix, '');
          const prefixedFeatureId = getCaseInsensitive(mediaFeatureNameMap, mediaFeatureName);

          if (prefixedFeatureId != null) {
            const index = relative(mediaFeature.sourceIndex);
            const endIndex = index + mediaFeature.name.length;

            features.push({
              endIndex,
              id: prefixedFeatureId,
              index,
              name: `"${mediaFeatureName}" media feature`,
              node,
              prefix: vendorPrefix,
            });
          }
        }
      });
    });
  }

  if (mediaAst != null) {
    csstree.walk(mediaAst as unknown as csstree.CssNode, (child) => {
      if (child.type !== 'Identifier' || child.name.toLowerCase() !== 'or' || child.loc == null) {
        return;
      }
      features.push({
        endIndex: relative(child.loc.end.offset),
        id: `at-rules.media.or_syntax`,
        index: relative(child.loc.start.offset),
        name: `"or" syntax for media queries`,
        node,
      });
    });
  }

  if (prelude != null) {
    csstree.walk(prelude, (child) => {
      if (child.type !== 'Function' || child.name.toLowerCase() !== 'calc') {
        return;
      }
      const index = relative(child.loc?.start.offset ?? 0);
      features.push({
        endIndex: relative(child.loc?.end.offset ?? 0),
        id: `at-rules.media.calc`,
        index,
        name: `calc() expressions in media queries`,
        node,
      });
    });
  }

  const isPrint =
    mediaAst != null &&
    mediaAst.children.some((query) => {
      return query.mediaType?.toLowerCase() === 'print' && query.modifier?.toLowerCase() !== 'not';
    });

  if ((context?.media ?? 0) >= 2) {
    features.push({
      endIndex: `@${node.name}`.length,
      id: `at-rules.media.nested-queries`,
      index: 0,
      name: `Nested media queries`,
      node,
    });
  }

  for (const feature of collectChildren({
    container: node,
    context: { ...context, paged: context?.paged === true || isPrint },
    ignoreFeatures,
  })) {
    features.push(feature);
  }

  return features;
}

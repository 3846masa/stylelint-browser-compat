import type { CollectChildren, CollectContext, Feature } from '~/types';

type Params = {
  collectChildren: CollectChildren;
  context?: CollectContext | undefined;
  ignoreFeatures: Set<string>;
  node: import('~/document').AtRule;
};

export function collectFeatures({ collectChildren, context, ignoreFeatures, node }: Params): Feature[] {
  return collectChildren({ container: node, context, ignoreFeatures });
}

import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  functionName: string;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ functionName, node, parent }: Params): Feature[] {
  if (functionName !== 'circle' && functionName !== 'ellipse') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  for (const child of node.nodes) {
    if (child.type !== 'word') {
      continue;
    }
    const keyword = child.value.toLowerCase();
    if (keyword !== 'closest-corner' && keyword !== 'farthest-corner') {
      continue;
    }
    const id = `types.basic-shape.${functionName}.${keyword}`;
    if (getCompatIdentifier(id) == null) {
      continue;
    }
    features.push({
      endIndex: offset + child.sourceEndIndex,
      id,
      index: offset + child.sourceIndex,
      name: `"${keyword}" for ${functionName}()`,
      node: parent,
    });
  }

  return features;
}

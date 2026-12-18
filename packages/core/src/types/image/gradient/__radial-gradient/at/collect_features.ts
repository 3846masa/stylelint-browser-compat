import type { Feature } from '~/types';

type Params = {
  colorStop: import('~/value_parser').Node[];
  colorStopIndex: number;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ colorStop, colorStopIndex, node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'radial-gradient' && funcName !== 'repeating-radial-gradient') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  if (colorStopIndex !== 0) {
    return features;
  }

  const atNode = colorStop.find((n) => n.type === 'word' && n.value === 'at');
  if (atNode != null) {
    const index = offset + atNode.sourceIndex;
    const endIndex = offset + atNode.sourceEndIndex;

    features.push({
      endIndex,
      id: `types.gradient.${funcName}.at`,
      index,
      name: `"at" syntax for ${funcName}()`,
      node: parent,
    });
  }

  return features;
}

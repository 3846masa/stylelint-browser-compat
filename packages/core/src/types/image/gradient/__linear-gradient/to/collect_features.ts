import type { Feature } from '~/types';

type Params = {
  colorStop: import('~/value_parser').Node[];
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ colorStop, node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'linear-gradient' && funcName !== 'repeating-linear-gradient') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  if (colorStop[0]?.type === 'word' && colorStop[0].value === 'to') {
    const index = offset + colorStop[0].sourceIndex;
    const endIndex = offset + (colorStop.at(-1)?.sourceEndIndex ?? 0);

    features.push({
      endIndex,
      id: `types.gradient.${funcName}.to`,
      index,
      name: `"to" keyword for ${funcName}()`,
      node: parent,
    });
  }

  return features;
}

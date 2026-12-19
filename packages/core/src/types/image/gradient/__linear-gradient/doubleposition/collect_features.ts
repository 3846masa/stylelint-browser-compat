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
    return features;
  }

  if (colorStop.length >= 5) {
    const index = offset + (colorStop[0]?.sourceIndex ?? 0);
    const endIndex = offset + (colorStop.at(-1)?.sourceEndIndex ?? 0);

    features.push({
      endIndex,
      id: `types.gradient.${funcName}.doubleposition`,
      index,
      name: `Double-position color stops for ${funcName}()`,
      node: parent,
    });
  }

  return features;
}

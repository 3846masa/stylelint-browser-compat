import type { Feature } from '~/types';
import { unit } from '~/value_parser';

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

  if (
    colorStopIndex !== 0 &&
    colorStop.length === 1 &&
    colorStop[0]?.type === 'word' &&
    unit(colorStop[0].value) !== false
  ) {
    const index = offset + colorStop[0].sourceIndex;
    const endIndex = offset + (colorStop.at(-1)?.sourceEndIndex ?? 0);

    features.push({
      endIndex,
      id: `types.gradient.${funcName}.interpolation_hints`,
      index,
      name: `Interpolation hints for ${funcName}()`,
      node: parent,
    });
  }

  return features;
}

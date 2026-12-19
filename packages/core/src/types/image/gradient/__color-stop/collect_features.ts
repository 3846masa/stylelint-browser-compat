import type { Feature } from '~/types';

type Params = {
  colorStop: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ colorStop, parent }: Params): Feature[] {
  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  for (const node of colorStop) {
    if (node.type !== 'function' || node.value.toLowerCase() !== 'calc') {
      continue;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id: `types.calc.gradient_color_stops`,
      index: offset + node.sourceIndex,
      name: `calc() in gradient color stops`,
      node: parent,
    });
  }

  return features;
}

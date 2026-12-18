import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  if (parent.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'aspect-ratio') {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const first = nodes.find((node) => node.type !== 'space');
  const hasSlash = nodes.some((node) => node.type === 'div' && node.value === '/');

  if (first != null && getCompatIdentifier('types.ratio') != null) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.ratio`,
      index: offset + first.sourceIndex,
      name: `ratio value`,
      node: parent,
    });
  }

  if (
    !hasSlash &&
    first?.type === 'word' &&
    /^(?:\d*\.)?\d+$/.test(first.value) &&
    getCompatIdentifier('types.ratio.number_value') != null
  ) {
    features.push({
      endIndex: offset + first.sourceEndIndex,
      id: `types.ratio.number_value`,
      index: offset + first.sourceIndex,
      name: `single number as ratio`,
      node: parent,
    });
  }

  return features;
}

import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const POSITION_PROPERTIES = new Set([
  'background-position',
  'background-position-x',
  'background-position-y',
  'mask-position',
  'object-position',
  'offset-position',
  'perspective-origin',
  'transform-origin',
]);

const KEYWORDS = new Set(['left', 'right', 'top', 'bottom', 'center']);

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (!POSITION_PROPERTIES.has(prop)) {
    return [];
  }

  const offset = parent.valueStartIndex;
  const features: Feature[] = [];
  const words = nodes.filter((node) => node.type !== 'space' && node.type !== 'div');
  const first = words[0];

  if (first == null) {
    return [];
  }

  const push = (id: string, name: string, index: number, endIndex: number): void => {
    if (getCompatIdentifier(id) == null) {
      return;
    }
    features.push({ endIndex, id, index, name, node: parent });
  };

  push(`types.position`, `position value`, offset + first.sourceIndex, offset + first.sourceEndIndex);

  const hasKeyword = words.some((node) => node.type === 'word' && KEYWORDS.has(node.value.toLowerCase()));
  const hasLength = words.some(
    (node) => node.type === 'word' && /^(?:[+-]?(?:\d*\.)?\d+(?:[a-z%]+)?|calc\()/i.test(node.value),
  );

  if (hasKeyword && hasLength) {
    push(
      `types.position.keyword_value_syntax`,
      `keyword and length combined in position`,
      offset + first.sourceIndex,
      offset + (words.at(-1) as import('~/value_parser').Node).sourceEndIndex,
    );
  }

  if (words.length >= 4) {
    push(
      `types.position.four_value_syntax`,
      `four-value position syntax`,
      offset + first.sourceIndex,
      offset + (words.at(-1) as import('~/value_parser').Node).sourceEndIndex,
    );
  }

  return features;
}

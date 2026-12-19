import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const BLOCK_LEVEL_TAGS = new Set([
  'address',
  'article',
  'aside',
  'blockquote',
  'body',
  'dd',
  'div',
  'dl',
  'dt',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hr',
  'li',
  'main',
  'nav',
  'ol',
  'p',
  'pre',
  'section',
  'table',
  'ul',
]);

type Params = {
  context: import('~/types').CollectContext;
  node: import('~/document').Declaration;
};

export function collectFeatures({ context, node }: Params): Feature[] {
  if (node.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'resize') {
    return [];
  }

  const id = `properties.resize.block_level_support`;
  if (getCompatIdentifier(id) == null) {
    return [];
  }
  if (!(context.subjectTags ?? []).some((tag) => BLOCK_LEVEL_TAGS.has(tag))) {
    return [];
  }

  return [
    {
      endIndex: node.prop.length,
      id,
      index: 0,
      name: `resize on block-level elements`,
      node,
    },
  ];
}

import path from 'node:path';

import type { Feature } from '~/types';

type Params = {
  node: import('~/value_parser').Node;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const features: Feature[] = [];

  if (node.type !== 'function' || node.value !== 'url' || node.nodes.length !== 1 || node.nodes[0] == null) {
    return features;
  }

  const urlPathNode = node.nodes[0];
  let url: URL | null = null;
  try {
    url = new URL(urlPathNode.value, 'https://example.com/');
  } catch {
    // Ignore invalid URLs.
  }

  if (url == null || (url.protocol !== 'http:' && url.protocol !== 'https:')) {
    return features;
  }

  const extension = path.extname(url.pathname);

  const offset = parent.valueStartIndex;
  const index = offset + urlPathNode.sourceIndex;
  const endIndex = offset + urlPathNode.sourceEndIndex;

  switch (extension.toLowerCase()) {
    case '.svg': {
      features.push({
        endIndex,
        id: `at-rules.font-face.SVG_fonts`,
        index,
        name: `SVG fonts`,
        node: parent,
      });
      break;
    }
    case '.woff': {
      features.push({
        endIndex,
        id: `at-rules.font-face.WOFF`,
        index,
        name: `WOFF`,
        node: parent,
      });
      break;
    }
    case '.woff2': {
      features.push({
        endIndex,
        id: `at-rules.font-face.WOFF_2`,
        index,
        name: `WOFF2`,
        node: parent,
      });
      break;
    }
  }

  return features;
}

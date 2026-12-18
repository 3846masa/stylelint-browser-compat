import { getCompatData, getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

/**
 * BCD describes hyphenation dictionary support per language. The language of
 * an element is not visible in CSS, but an explicit `:lang()` / `[lang]` in the
 * selector is a reliable hint.
 */
function buildLanguageMap(): Map<string, string[]> {
  const map = new Map<string, string[]>();
  const data = getCompatData('properties.hyphens') as Record<
    string,
    { __compat?: { description?: string } } | undefined
  >;

  for (const [key, entry] of Object.entries(data)) {
    if (!key.startsWith('language_')) {
      continue;
    }
    const matches = [...(entry?.__compat?.description ?? '').matchAll(/\(([^)]*)\)/g)];
    const codes = matches.at(-1)?.[1];
    if (codes == null) {
      continue;
    }
    for (const raw of codes.split(',')) {
      const code = raw.trim().toLowerCase().replace(/\*$/, '').split('-')[0] as string;
      if (!/^[a-z]{2,3}$/.test(code)) {
        continue;
      }
      const list = map.get(code) ?? [];
      if (!list.includes(key)) {
        list.push(key);
      }
      map.set(code, list);
    }
  }

  return map;
}

let languageMap: Map<string, string[]> | undefined;

function getLanguageMap(): Map<string, string[]> {
  languageMap ??= buildLanguageMap();
  return languageMap;
}

type Params = {
  context: import('~/types').CollectContext;
  node: import('~/document').Declaration;
  valueRoot: import('~/value_parser').ParsedValue;
};

export function collectFeatures({ context, node, valueRoot }: Params): Feature[] {
  if (node.prop.replace(/^-(webkit|moz|ms|o)-/, '') !== 'hyphens') {
    return [];
  }

  const auto = valueRoot.nodes.find(
    (valueNode) => valueNode.type === 'word' && valueNode.value.toLowerCase() === 'auto',
  );
  if (auto == null || auto.type !== 'word') {
    return [];
  }

  const offset = node.valueStartIndex;
  const features: Feature[] = [];

  for (const language of context.languages ?? []) {
    for (const key of getLanguageMap().get(language) ?? []) {
      const id = `properties.hyphens.${key}`;
      if (getCompatIdentifier(id) == null) {
        continue;
      }
      features.push({
        endIndex: offset + auto.sourceEndIndex,
        id,
        index: offset + auto.sourceIndex,
        name: `Hyphenation dictionary for "${language}"`,
        node,
      });
    }
  }

  return features;
}

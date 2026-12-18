import { collectFeatures as collectAtRuleFeatures } from '~/at-rules/collect_features';
import { GLOBAL_KEYWORDS } from '~/css_keywords';
import type { Container, Rule } from '~/document';
import { collectFeatures as collectPropertyFeatures } from '~/properties/collect_features';
import selectorParser from '~/selector_parser';
import { collectFeatures as collectSelectorFeatures } from '~/selectors/collect_features';
import type { CollectContext, Feature } from '~/types';
import { collectFeatures as collectTypeFeatures } from '~/types/collect_features';
import valueParser from '~/value_parser';

type Params = {
  container: Container;
  context?: CollectContext | undefined;
  ignoreFeatures: Set<string>;
};

const SVG_TAGS = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'defs',
  'use',
  'symbol',
  'marker',
  'clippath',
  'mask',
  'pattern',
  'lineargradient',
  'radialgradient',
  'stop',
  'filter',
  'feblend',
  'feblur',
  'fecolormatrix',
  'fecomposite',
  'fedisplacementmap',
  'feflood',
  'fegaussianblur',
  'femerge',
  'femorphology',
  'feoffset',
  'foreignobject',
  'switch',
  'view',
]);

/**
 * Derive the layout context of a rule from its own declarations and selector.
 */
function deriveRuleContext(node: Rule): CollectContext {
  const context: CollectContext = {};

  for (const child of node.nodes) {
    if (child.type !== 'decl') {
      continue;
    }
    const prop = child.prop.toLowerCase();
    const value = child.value.trim().toLowerCase();

    if (prop === 'display' && !GLOBAL_KEYWORDS.has(value)) {
      context.display = value;
    } else if (
      ['column-count', 'column-width', 'columns'].includes(prop) &&
      value !== 'auto' &&
      !GLOBAL_KEYWORDS.has(value)
    ) {
      context.multicol = true;
    } else if (prop === 'writing-mode' && !GLOBAL_KEYWORDS.has(value)) {
      context.writingMode = value;
    } else if (prop === 'transition-property') {
      context.transitionProperties = value.split(/[\s,]+/).filter(Boolean);
    }
  }

  const svgTags = new Set<string>();
  const htmlTags = new Set<string>();
  const subjectTags = new Set<string>();
  const prelude = node.prelude;
  const selectorRoot =
    prelude.type === 'Raw' ? selectorParser().ast(prelude.value) : selectorParser().ast(prelude, node.startOffset);
  for (const selector of selectorRoot.nodes) {
    // Only the rightmost compound is the subject element. Do not descend into
    // pseudo-class arguments such as `:has(svg)`.
    const current = new Set<string>();
    for (const part of selector.nodes) {
      if (part.type === 'combinator') {
        current.clear();
      } else if (part.type === 'tag') {
        current.add(part.value.toLowerCase());
      }
    }
    for (const tag of current) {
      subjectTags.add(tag);
      if (SVG_TAGS.has(tag)) {
        svgTags.add(tag);
      } else {
        htmlTags.add(tag);
      }
    }
  }

  if (subjectTags.size > 0) {
    context.subjectTags = [...subjectTags];
  }

  if (svgTags.size > 0) {
    context.svg = true;
  } else if (htmlTags.size > 0) {
    context.svg = false;
  }

  const languages = new Set<string>();
  const addLanguage = (value: string): void => {
    for (const part of value.split(',')) {
      const code = part.trim().toLowerCase();
      if (code === '' || code.startsWith('*')) {
        continue;
      }
      languages.add(code.split('-')[0] as string);
    }
  };
  selectorRoot.walk((selectorNode) => {
    // Read from selector nodes, not the raw text: attribute values such as
    // `[data-x=":lang(tr)"]` must not be mistaken for a language hint.
    if (selectorNode.type === 'pseudo') {
      for (const match of selectorNode.toString().matchAll(/:lang\(([^)]*)\)/gi)) {
        addLanguage(match[1] ?? '');
      }
    } else if (selectorNode.type === 'attribute') {
      for (const match of selectorNode.toString().matchAll(/\[lang\s*[|^$*~]?=\s*["']?([^"'\]]+)/gi)) {
        addLanguage(match[1] ?? '');
      }
    }
  });
  if (languages.size > 0) {
    context.languages = [...languages];
  }

  return context;
}

function mergeRuleContext(parent: CollectContext, own: CollectContext): CollectContext {
  const merged: CollectContext = { ...parent, ...own };

  // These describe the subject element itself, not an ancestor.
  if (own.display == null) {
    delete merged.display;
  }
  if (own.multicol == null) {
    delete merged.multicol;
  }
  if (own.subjectTags == null) {
    delete merged.subjectTags;
  }
  if (own.transitionProperties == null) {
    delete merged.transitionProperties;
  }

  return merged;
}

export function collectFeatures({ container, context = {}, ignoreFeatures }: Params): Feature[] {
  const features: Feature[] = [];

  // Avoid push(...items): the spread is a function call and overflows the
  // stack for very large feature lists.
  const append = (items: Feature[]): void => {
    for (const item of items) {
      features.push(item);
    }
  };

  container.each((node) => {
    if (node.type === 'atrule') {
      const atRuleContext =
        node.name.toLowerCase() === 'media' ? { ...context, media: (context.media ?? 0) + 1 } : context;
      append(
        collectAtRuleFeatures({
          collectChildren: collectFeatures,
          context: atRuleContext,
          ignoreFeatures,
          node,
        }).filter((f) => !ignoreFeatures.has(f.id)),
      );
    }
    if (node.type === 'rule') {
      append(collectSelectorFeatures({ node }).filter((f) => !ignoreFeatures.has(f.id)));
      append(
        collectFeatures({
          container: node,
          context: mergeRuleContext(context, deriveRuleContext(node)),
          ignoreFeatures,
        }),
      );
    }
    if (node.type === 'decl') {
      // Custom properties accept arbitrary token streams, so analysing them
      // as a regular property value produces false positives.
      if (node.prop.startsWith('--')) {
        return;
      }

      const valueRoot = valueParser(node.valueNode);

      append(collectPropertyFeatures({ context, node, valueRoot }).filter((f) => !ignoreFeatures.has(f.id)));
      append(collectTypeFeatures({ nodes: valueRoot.nodes, parent: node }).filter((f) => !ignoreFeatures.has(f.id)));
    }
  });

  return features;
}

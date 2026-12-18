import { getCompatData, getCompatIdentifier } from '~/bcd';
import { setBounded } from '~/cache_utils';
import { GLOBAL_KEYWORDS } from '~/css_keywords';
import { getCaseInsensitive, hasCaseInsensitive } from '~/map_utils';
import { collectFeatures as collectPropertiesMozOrientFeatures } from '~/properties/-moz-orient/collect_features';
import { collectFeatures as collectPropertiesMozUserInputFeatures } from '~/properties/-moz-user-input/collect_features';
import { collectFeatures as collectPropertiesAlignContentFeatures } from '~/properties/align-content/collect_features';
import { collectFeatures as collectPropertiesAlignItemsFeatures } from '~/properties/align-items/collect_features';
import { collectFeatures as collectPropertiesAlignSelfFeatures } from '~/properties/align-self/collect_features';
import { collectFeatures as collectPropertiesAnimationFeatures } from '~/properties/animation/collect_features';
import { collectFeatures as collectPropertiesAnimationDirectionFeatures } from '~/properties/animation-direction/collect_features';
import { collectFeatures as collectPropertiesAnimationTimingFunctionFeatures } from '~/properties/animation-timing-function/collect_features';
import { collectFeatures as collectPropertiesAppearanceFeatures } from '~/properties/appearance/collect_features';
import { collectFeatures as collectPropertiesBackgroundFeatures } from '~/properties/background/collect_features';
import { collectFeatures as collectPropertiesBackgroundAttachmentFeatures } from '~/properties/background-attachment/collect_features';
import { collectFeatures as collectPropertiesBackgroundClipFeatures } from '~/properties/background-clip/collect_features';
import { collectFeatures as collectPropertiesBackgroundImageFeatures } from '~/properties/background-image/collect_features';
import { collectFeatures as collectPropertiesBackgroundOriginFeatures } from '~/properties/background-origin/collect_features';
import { collectFeatures as collectPropertiesBackgroundPositionFeatures } from '~/properties/background-position/collect_features';
import { collectFeatures as collectPropertiesBackgroundRepeatFeatures } from '~/properties/background-repeat/collect_features';
import { collectFeatures as collectPropertiesBackgroundSizeFeatures } from '~/properties/background-size/collect_features';
import { collectFeatures as collectPropertiesBlockSizeFeatures } from '~/properties/block-size/collect_features';
import { collectFeatures as collectPropertiesBorderBottomLeftRadiusFeatures } from '~/properties/border-bottom-left-radius/collect_features';
import { collectFeatures as collectPropertiesBorderBottomRightRadiusFeatures } from '~/properties/border-bottom-right-radius/collect_features';
import { collectFeatures as collectPropertiesBorderRadiusFeatures } from '~/properties/border-radius/collect_features';
import { collectFeatures as collectPropertiesBorderTopLeftRadiusFeatures } from '~/properties/border-top-left-radius/collect_features';
import { collectFeatures as collectPropertiesBorderTopRightRadiusFeatures } from '~/properties/border-top-right-radius/collect_features';
import { collectFeatures as collectPropertiesBoxShadowFeatures } from '~/properties/box-shadow/collect_features';
import { collectFeatures as collectPropertiesCaptionSideFeatures } from '~/properties/caption-side/collect_features';
import { collectFeatures as collectPropertiesClearFeatures } from '~/properties/clear/collect_features';
import { collectFeatures as collectPropertiesClipPathFeatures } from '~/properties/clip-path/collect_features';
import { collectFeatures as collectPropertiesContentFeatures } from '~/properties/content/collect_features';
import { collectFeatures as collectPropertiesHyphensFeatures } from '~/properties/hyphens/collect_features';
import { collectFeatures as collectPropertiesJustifyContentFeatures } from '~/properties/justify-content/collect_features';
import { propertyNameSet } from '~/properties/property_name_set';
import { collectFeatures as collectPropertiesResizeFeatures } from '~/properties/resize/collect_features';
import { collectFeatures as collectPropertiesTextTransformFeatures } from '~/properties/text-transform/collect_features';
import type { Feature } from '~/types';
import { functionNameMap } from '~/types/function_name_map';
import { valueNameMap } from '~/types/value_name_map';

const MAX_COMPAT_KEYS_CACHE_ENTRIES = 1000;
const compatKeysCache = new Map<string, string[]>();

function compatKeys(prop: string): string[] {
  let keys = compatKeysCache.get(prop);
  if (keys == null) {
    keys = Object.keys(getCompatData(`properties.${prop}`)).filter((key) => key !== '__compat');
    setBounded(compatKeysCache, prop, keys, MAX_COMPAT_KEYS_CACHE_ENTRIES);
  }
  return keys;
}

/**
 * Resolve the BCD id for a value of a property. BCD keys are not always the
 * literal CSS token (e.g. `optimizeQuality`, `fit-content_function`), so the
 * lookup falls back to a case-insensitive match and to the `_function` suffix
 * for functions.
 */
function resolveValueFeatureId(prop: string, value: string, isFunction: boolean): string | undefined {
  const candidates = isFunction ? [`${value}_function`, value] : [value];
  const keys = compatKeys(prop);

  for (const candidate of candidates) {
    for (const key of [candidate, ...keys.filter((key) => key.toLowerCase() === candidate.toLowerCase())]) {
      const featureId = `properties.${prop}.${key}`;
      if (getCompatIdentifier(featureId) != null) {
        return featureId;
      }
    }
  }
  return;
}

function collectGenericValueFeatures({
  layoutContext,
  node,
  normalizedProps,
  valueRoot,
}: {
  layoutContext: 'flex' | 'grid' | 'unknown';
  node: import('~/document').Declaration;
  normalizedProps: string;
  valueRoot: import('~/value_parser').ParsedValue;
}): Feature[] {
  const features: Feature[] = [];
  const offset = node.valueStartIndex;
  const seen = new Set<string>();

  for (const valueNode of valueRoot.nodes) {
    if (valueNode.type === 'function') {
      const functionName = valueNode.value.toLowerCase();
      if (hasCaseInsensitive(functionNameMap, functionName)) {
        continue;
      }
      const featureId = resolveValueFeatureId(normalizedProps, valueNode.value, true);
      if (featureId == null) {
        continue;
      }
      features.push({
        endIndex: offset + valueNode.sourceEndIndex,
        id: featureId,
        index: offset + valueNode.sourceIndex,
        layoutContext,
        name: `"${valueNode.value}()" function specified as ${normalizedProps}`,
        node,
      });
      continue;
    }

    if (valueNode.type !== 'word') {
      continue;
    }

    const keyword = valueNode.value.toLowerCase();
    if (GLOBAL_KEYWORDS.has(keyword)) {
      continue;
    }

    const featureId = resolveValueFeatureId(normalizedProps, valueNode.value, false);
    if (featureId == null || seen.has(`${featureId}:${String(valueNode.sourceIndex)}`)) {
      continue;
    }
    seen.add(`${featureId}:${String(valueNode.sourceIndex)}`);

    features.push({
      endIndex: offset + valueNode.sourceEndIndex,
      id: featureId,
      index: offset + valueNode.sourceIndex,
      layoutContext,
      name: `"${valueNode.rawValue}" value specified as ${normalizedProps}`,
      node,
    });
  }

  return features;
}

type Params = {
  context?: import('~/types').CollectContext;
  node: import('~/document').Declaration;
  valueRoot: import('~/value_parser').ParsedValue;
};

const ALIGN_CONTEXT_PROPERTIES = new Set([
  'align-content',
  'align-items',
  'align-self',
  'justify-content',
  'justify-items',
  'justify-self',
  'place-content',
  'place-items',
  'place-self',
]);

const GAP_CONTEXT_PROPERTIES = new Set(['gap', 'row-gap', 'column-gap']);

const BREAK_CONTEXT_PROPERTIES = new Set(['break-after', 'break-before', 'break-inside']);

function isFlexDisplay(display: string): boolean {
  return /(^|\s)(inline-)?flex(\s|$)/.test(display);
}

function isGridDisplay(display: string): boolean {
  return /(^|\s)(inline-)?grid(-lanes)?(\s|$)/.test(display);
}

function collectContextFeatures({
  context,
  node,
  normalizedProps,
  valueRoot,
}: {
  context: import('~/types').CollectContext;
  node: import('~/document').Declaration;
  normalizedProps: string;
  valueRoot: import('~/value_parser').ParsedValue;
}): Feature[] {
  const features: Feature[] = [];
  const display = context.display ?? '';
  const flex = isFlexDisplay(display);
  const grid = isGridDisplay(display);
  const offset = node.valueStartIndex;

  const push = (id: string, name: string, index = 0, endIndex = node.prop.length): void => {
    if (getCompatIdentifier(id) == null) {
      return;
    }
    features.push({ endIndex, id, index, name, node });
  };

  const pushValueFeatures = (contextId: string, contextName: string): void => {
    for (const valueNode of valueRoot.nodes) {
      if (valueNode.type === 'function') {
        if (valueNode.value.toLowerCase() !== 'calc') {
          continue;
        }
        if (getCompatIdentifier(`${contextId}.calc_values`) != null) {
          features.push({
            endIndex: offset + valueNode.sourceEndIndex,
            id: `${contextId}.calc_values`,
            index: offset + valueNode.sourceIndex,
            name: `calc() values for ${contextName}`,
            node,
          });
        }
        continue;
      }
      if (valueNode.type !== 'word') {
        continue;
      }
      if (valueNode.value.endsWith('%') && getCompatIdentifier(`${contextId}.percentage_values`) != null) {
        features.push({
          endIndex: offset + valueNode.sourceEndIndex,
          id: `${contextId}.percentage_values`,
          index: offset + valueNode.sourceIndex,
          name: `percentage values for ${contextName}`,
          node,
        });
        continue;
      }
      const keyword = valueNode.value.toLowerCase();
      if (getCompatIdentifier(`${contextId}.${keyword}`) != null) {
        features.push({
          endIndex: offset + valueNode.sourceEndIndex,
          id: `${contextId}.${keyword}`,
          index: offset + valueNode.sourceIndex,
          name: `"${valueNode.value}" value for ${contextName}`,
          node,
        });
      }
    }
  };

  if (ALIGN_CONTEXT_PROPERTIES.has(normalizedProps)) {
    if (flex) {
      push(`properties.${normalizedProps}.context_flex`, `"${normalizedProps}" in flex layout`);
    }
    if (grid) {
      const id = `properties.${normalizedProps}.context_grid`;
      push(id, `"${normalizedProps}" in grid layout`);
      pushValueFeatures(id, `"${normalizedProps}" in grid layout`);
    }
  }

  if (GAP_CONTEXT_PROPERTIES.has(normalizedProps)) {
    if (flex) {
      push(`properties.${normalizedProps}.flex_context`, `"${normalizedProps}" in flex layout`);
    }
    if (grid) {
      const id = `properties.${normalizedProps}.grid_context`;
      push(id, `"${normalizedProps}" in grid layout`);
      pushValueFeatures(id, `"${normalizedProps}" in grid layout`);
    }
    if (context.multicol === true) {
      const id = `properties.${normalizedProps}.multicol_context`;
      push(id, `"${normalizedProps}" in multicol layout`);
      pushValueFeatures(id, `"${normalizedProps}" in multicol layout`);
    }
  }

  if (BREAK_CONTEXT_PROPERTIES.has(normalizedProps)) {
    if (context.multicol === true) {
      const id = `properties.${normalizedProps}.multicol_context`;
      push(id, `"${normalizedProps}" in multicol layout`);
      pushValueFeatures(id, `"${normalizedProps}" in multicol layout`);
    }
    if (context.paged === true) {
      const id = `properties.${normalizedProps}.paged_context`;
      push(id, `"${normalizedProps}" in paged media`);
      pushValueFeatures(id, `"${normalizedProps}" in paged media`);
    }
  }

  return features;
}

function hasSvgUrl(nodes: import('~/value_parser').Node[]): boolean {
  const stack = [...nodes];
  while (stack.length > 0) {
    const node = stack.pop() as import('~/value_parser').Node;
    if (node.type === 'function') {
      if (node.value.toLowerCase() === 'url') {
        const target = node.nodes.find((child) => child.type === 'string' || child.type === 'word');
        if (target != null && /\.svg(?:[?#].*)?$/i.test(target.value)) {
          return true;
        }
      }
      for (const child of node.nodes) {
        stack.push(child);
      }
    }
  }
  return false;
}

const POSITION_KEYWORDS = new Set(['left', 'right', 'top', 'bottom', 'center']);
const TEXT_DECORATION_STYLES = new Set(['solid', 'double', 'dotted', 'dashed', 'wavy']);

function isLengthLike(value: string): boolean {
  return /^(?:[+-]?(?:\d*\.)?\d+[a-z%]*|calc\()/i.test(value);
}

/**
 * Detect value-level sub-features of properties (multi-keyword syntaxes,
 * context-relative values, etc.).
 */
function collectValueSyntaxFeatures({
  context,
  node,
  normalizedProps,
  valueRoot,
}: {
  context: import('~/types').CollectContext;
  node: import('~/document').Declaration;
  normalizedProps: string;
  valueRoot: import('~/value_parser').ParsedValue;
}): Feature[] {
  const features: Feature[] = [];
  const offset = node.valueStartIndex;

  const words = valueRoot.nodes.filter(
    (valueNode): valueNode is import('~/value_parser').WordNode => valueNode.type === 'word',
  );
  const functions = valueRoot.nodes.filter(
    (valueNode): valueNode is import('~/value_parser').FunctionNode => valueNode.type === 'function',
  );
  const first = valueRoot.nodes.find((valueNode) => valueNode.type !== 'space');
  const last = [...valueRoot.nodes].reverse().find((valueNode) => valueNode.type !== 'space');

  const push = (
    id: string,
    name: string,
    index = first == null ? 0 : offset + first.sourceIndex,
    endIndex = last == null ? node.prop.length : offset + last.sourceEndIndex,
  ): void => {
    if (getCompatIdentifier(id) == null) {
      return;
    }
    features.push({ endIndex, id, index, name, node });
  };

  if (context.svg === true) {
    push(`properties.${normalizedProps}.svg_elements`, `"${normalizedProps}" on SVG elements`);
  } else if (context.svg === false) {
    push(`properties.${normalizedProps}.html_elements`, `"${normalizedProps}" on HTML elements`);
  }

  if (first == null || last == null) {
    return features;
  }

  const hasKeyword = words.some((word) => POSITION_KEYWORDS.has(word.value.toLowerCase()));
  const hasLength = words.some((word) => isLengthLike(word.value));

  switch (normalizedProps) {
    case 'z-index': {
      if (words[0]?.value.startsWith('-')) {
        push(`properties.z-index.negative_values`, `negative value for z-index`);
      }
      break;
    }
    case 'display': {
      if (words.length >= 2) {
        push(`properties.display.multi-keyword_values`, `multi-keyword value for display`);
      }
      break;
    }
    case 'overflow': {
      if (words.length >= 2) {
        push(`properties.overflow.multiple_keywords`, `multiple keywords for overflow`);
      }
      break;
    }
    case 'text-overflow': {
      if (words.length === 2) {
        push(`properties.text-overflow.two_value_syntax`, `two-value syntax for text-overflow`);
      }
      break;
    }
    case 'border-radius': {
      if (words.length === 4) {
        push(`properties.border-radius.4_values_for_4_corners`, `4 values for 4 corners of border-radius`);
      }
      break;
    }
    case 'contain-intrinsic-size': {
      if (words.length === 2 && words[0]?.value.toLowerCase() === 'auto' && words[1]?.value.toLowerCase() === 'none') {
        push(`properties.contain-intrinsic-size.auto_none`, `"auto none" value for contain-intrinsic-size`);
      }
      break;
    }
    case 'transform-origin': {
      if (words.length === 3) {
        push(`properties.transform-origin.three_value_syntax`, `three-value syntax for transform-origin`);
      }
      break;
    }
    case 'rotate': {
      if (words.length === 4 || (words.length === 2 && ['x', 'y', 'z'].includes(words[0]?.value.toLowerCase() ?? ''))) {
        push(`properties.rotate.x_y_z_angle`, `x, y, or z axis name plus angle value for rotate`);
      }
      break;
    }
    case 'caption-side': {
      if (
        context.writingMode?.startsWith('vertical') === true &&
        ['top', 'bottom'].includes(words[0]?.value.toLowerCase() ?? '')
      ) {
        push(`properties.caption-side.writing-mode_relative_values`, `writing-mode relative value for caption-side`);
      }
      break;
    }
    case 'border-image': {
      if (!words.some((word) => /^\d/.test(word.value))) {
        push(`properties.border-image.optional_border_image_slice`, `optional border-image-slice in border-image`);
      }
      break;
    }
    case 'transition-property': {
      if (words.some((word) => !['all', 'none'].includes(word.value.toLowerCase()))) {
        push(`properties.transition-property.IDENT_value`, `IDENT value for transition-property`);
      }
      break;
    }
    case 'font-size': {
      if (words.some((word) => /rem$/i.test(word.value))) {
        push(`properties.font-size.rem_values`, `rem value for font-size`);
      }
      break;
    }
    case 'offset-path': {
      if (
        functions.some((fn) =>
          ['circle', 'ellipse', 'inset', 'path', 'polygon', 'rect', 'xywh'].includes(fn.value.toLowerCase()),
        )
      ) {
        push(`properties.offset-path.basic_shape`, `basic shape for offset-path`);
      }
      break;
    }
    case 'mask-image': {
      if (valueRoot.nodes.some((valueNode) => valueNode.type === 'div' && valueNode.value === ',')) {
        push(`properties.mask-image.multiple_mask_images`, `multiple mask images`);
      }
      if (hasSvgUrl(valueRoot.nodes)) {
        push(`properties.mask-image.svg_masks`, `SVG masks`);
      }
      break;
    }
    case 'background': {
      if (hasSvgUrl(valueRoot.nodes)) {
        push(`properties.background.SVG_image_as_background`, `SVG image as background`);
      }
      break;
    }
    case 'background-position':
    case 'background-position-x':
    case 'background-position-y': {
      if (hasKeyword && hasLength) {
        push(`properties.${normalizedProps}.side-relative_values`, `side-relative values`);
      }
      break;
    }
    case 'cursor': {
      let nearestWord: import('~/value_parser').WordNode | undefined;
      for (let index = valueRoot.nodes.length - 1; index >= 0; index -= 1) {
        const valueNode = valueRoot.nodes[index];
        if (valueNode?.type === 'word') {
          nearestWord = valueNode;
        } else if (
          valueNode?.type === 'function' &&
          valueNode.value.toLowerCase() === 'url' &&
          nearestWord != null &&
          /^[+-]?\d/.test(nearestWord.value)
        ) {
          push(`properties.cursor.url_positioning_syntax`, `url() positioning syntax`);
        }
      }
      break;
    }
    case 'text-decoration': {
      const hasStyle = words.some((word) => TEXT_DECORATION_STYLES.has(word.value.toLowerCase()));
      const hasColor =
        functions.some((fn) =>
          ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color', 'color-mix'].includes(
            fn.value.toLowerCase(),
          ),
        ) ||
        words.some(
          (word) =>
            word.value.toLowerCase() === 'currentcolor' ||
            getCaseInsensitive(valueNameMap, word.value) === 'types.color.named-color',
        );
      if (hasStyle || hasColor) {
        push(`properties.text-decoration.includes_color-and-style`, `color and style included in text-decoration`);
      }
      if (words.some((word) => isLengthLike(word.value))) {
        push(`properties.text-decoration.includes_thickness`, `thickness included in text-decoration`);
      }
      break;
    }
    case 'font-variant-alternates': {
      if (functions.some((fn) => fn.value.toLowerCase() === 'character-variant')) {
        push(`properties.font-variant-alternates.character_variant`, `character-variant() function`);
      }
      break;
    }
    case 'column-rule-color': {
      const colorCount = valueRoot.nodes.filter((valueNode) => {
        if (valueNode.type === 'function') {
          return ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color', 'color-mix'].includes(
            valueNode.value.toLowerCase(),
          );
        }
        return (
          valueNode.type === 'word' &&
          (valueNode.value.startsWith('#') ||
            valueNode.value.toLowerCase() === 'currentcolor' ||
            getCaseInsensitive(valueNameMap, valueNode.value) === 'types.color.named-color')
        );
      }).length;
      if (colorCount >= 2) {
        push(`properties.column-rule-color.multiple_colors`, `multiple colors for column-rule-color`);
      }
      break;
    }
    case 'dynamic-range-limit': {
      if (functions.some((fn) => fn.value.toLowerCase() === 'dynamic-range-limit-mix')) {
        push(
          `properties.dynamic-range-limit.dynamic-range-limit-mix_values`,
          `dynamic-range-limit-mix() values for dynamic-range-limit`,
        );
      }
      break;
    }
    case 'transition-behavior': {
      if (!words.some((word) => word.value.toLowerCase() === 'allow-discrete')) {
        break;
      }
      const transitionProperties = context.transitionProperties ?? [];
      if (transitionProperties.includes('all') || transitionProperties.includes('display')) {
        push(`properties.transition-behavior.transitionable_display`, `transitionable display`);
      }
      if (transitionProperties.includes('all') || transitionProperties.includes('content-visibility')) {
        push(`properties.transition-behavior.transitionable_content-visibility`, `transitionable content-visibility`);
      }
      break;
    }
    case 'white-space': {
      if (words.length >= 2) {
        push(`properties.white-space.shorthand_values`, `shorthand values for white-space`);
      }
      break;
    }
  }

  return features;
}

export function collectFeatures({ context = {}, node, valueRoot }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  const [vendorPrefix] = /^-(webkit|moz|ms|o)-/.exec(node.prop) ?? [];

  if (propertyNameSet.has(node.prop)) {
    featureGroups.push([
      {
        endIndex: node.prop.length,
        id: `properties.${node.prop}`,
        index: 0,
        name: `"${node.prop}" property`,
        node,
        ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
      },
    ]);
  } else if (vendorPrefix != null) {
    const prop = node.prop.replace(vendorPrefix, '');

    if (propertyNameSet.has(prop)) {
      featureGroups.push([
        {
          endIndex: node.prop.length,
          id: `properties.${prop}`,
          index: 0,
          name: `"${prop}" property`,
          node: node,
          prefix: vendorPrefix,
        },
      ]);
    }
  }

  const normalizedProps = propertyNameSet.has(node.prop) ? node.prop : node.prop.replace(/^-(webkit|moz|ms|o)-/, '');

  switch (normalizedProps) {
    case '-moz-orient': {
      featureGroups.push(collectPropertiesMozOrientFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case '-moz-user-input': {
      featureGroups.push(collectPropertiesMozUserInputFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'animation': {
      featureGroups.push(collectPropertiesAnimationDirectionFeatures({ nodes: valueRoot.nodes, parent: node }));
      featureGroups.push(collectPropertiesAnimationTimingFunctionFeatures({ nodes: valueRoot.nodes, parent: node }));
      featureGroups.push(collectPropertiesAnimationFeatures({ node, valueRoot }));
      break;
    }
    case 'animation-direction': {
      featureGroups.push(collectPropertiesAnimationDirectionFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'animation-timing-function': {
      featureGroups.push(collectPropertiesAnimationTimingFunctionFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'align-content': {
      featureGroups.push(collectPropertiesAlignContentFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'align-items': {
      featureGroups.push(collectPropertiesAlignItemsFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'align-self': {
      featureGroups.push(collectPropertiesAlignSelfFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'appearance': {
      featureGroups.push(collectPropertiesAppearanceFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background': {
      featureGroups.push(collectPropertiesBackgroundFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-attachment': {
      featureGroups.push(collectPropertiesBackgroundAttachmentFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-clip': {
      featureGroups.push(collectPropertiesBackgroundClipFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-image': {
      featureGroups.push(collectPropertiesBackgroundImageFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-origin': {
      featureGroups.push(collectPropertiesBackgroundOriginFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-position': {
      featureGroups.push(collectPropertiesBackgroundPositionFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-repeat': {
      featureGroups.push(collectPropertiesBackgroundRepeatFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'background-size': {
      featureGroups.push(collectPropertiesBackgroundSizeFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'block-size': {
      featureGroups.push(collectPropertiesBlockSizeFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'border-bottom-left-radius': {
      featureGroups.push(collectPropertiesBorderBottomLeftRadiusFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'border-bottom-right-radius': {
      featureGroups.push(collectPropertiesBorderBottomRightRadiusFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'border-top-left-radius': {
      featureGroups.push(collectPropertiesBorderTopLeftRadiusFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'border-top-right-radius': {
      featureGroups.push(collectPropertiesBorderTopRightRadiusFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'border-radius': {
      featureGroups.push(collectPropertiesBorderRadiusFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'box-shadow': {
      featureGroups.push(collectPropertiesBoxShadowFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'caption-side': {
      featureGroups.push(collectPropertiesCaptionSideFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'clear': {
      featureGroups.push(collectPropertiesClearFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'clip-path': {
      featureGroups.push(collectPropertiesClipPathFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'justify-content': {
      featureGroups.push(collectPropertiesJustifyContentFeatures({ nodes: valueRoot.nodes, parent: node }));
      break;
    }
    case 'hyphens': {
      featureGroups.push(collectPropertiesHyphensFeatures({ context, node, valueRoot }));
      break;
    }
    case 'content': {
      featureGroups.push(collectPropertiesContentFeatures({ node, valueRoot }));
      break;
    }
    case 'resize': {
      featureGroups.push(collectPropertiesResizeFeatures({ context, node }));
      break;
    }
    case 'text-transform': {
      featureGroups.push(collectPropertiesTextTransformFeatures({ context, node, valueRoot }));
      break;
    }
    default: {
      break;
    }
  }

  const display = context.display ?? '';
  featureGroups.push(
    collectGenericValueFeatures({
      layoutContext: isGridDisplay(display) ? 'grid' : isFlexDisplay(display) ? 'flex' : 'unknown',
      node,
      normalizedProps,
      valueRoot,
    }),
  );
  featureGroups.push(collectContextFeatures({ context, node, normalizedProps, valueRoot }));
  featureGroups.push(collectValueSyntaxFeatures({ context, node, normalizedProps, valueRoot }));

  const features = featureGroups.flat();
  const seen = new Set<string>();
  return features.filter((feature) => {
    const key = `${feature.id}:${String(feature.index)}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

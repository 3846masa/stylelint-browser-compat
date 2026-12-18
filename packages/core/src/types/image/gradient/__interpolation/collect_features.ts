import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

const COLOR_SPACES = new Set([
  'a98-rgb',
  'display-p3',
  'hsl',
  'hwb',
  'lab',
  'lch',
  'oklab',
  'oklch',
  'prophoto-rgb',
  'rec2020',
  'srgb',
  'srgb-linear',
  'xyz',
  'xyz-d50',
  'xyz-d65',
]);

const HUE_METHODS = new Set(['shorter', 'longer', 'increasing', 'decreasing']);

type Params = {
  gradientName: string;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ gradientName, node, parent }: Params): Feature[] {
  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  const stopCount = node.nodes.filter((child) => child.type === 'div' && child.value === ',').length + 1;
  if (stopCount === 1 && getCompatIdentifier(`types.gradient.${gradientName}.single_color_stop`) != null) {
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id: `types.gradient.${gradientName}.single_color_stop`,
      index: offset + node.sourceIndex,
      name: `Single color stop for ${gradientName}`,
      node: parent,
    });
  }

  for (const [index, child] of node.nodes.entries()) {
    if (child.type !== 'word' || child.value.toLowerCase() !== 'in') {
      continue;
    }

    const words: import('~/value_parser').Node[] = [];
    for (let nextIndex = index + 1; nextIndex < node.nodes.length; nextIndex += 1) {
      const next = node.nodes[nextIndex];
      if (next?.type === 'space') {
        continue;
      }
      if (next?.type !== 'word') {
        break;
      }
      words.push(next);
      if (words.length === 3) {
        break;
      }
    }

    const space = words[0];
    if (space == null || space.type !== 'word' || !COLOR_SPACES.has(space.value.toLowerCase())) {
      continue;
    }

    const interpolationId = `types.gradient.${gradientName}.interpolation_color_space`;
    if (getCompatIdentifier(interpolationId) != null) {
      features.push({
        endIndex: offset + space.sourceEndIndex,
        id: interpolationId,
        index: offset + child.sourceIndex,
        name: `Interpolation color space for ${gradientName}`,
        node: parent,
      });
    }

    const hueMethod = words[1];
    const hue = words[2];
    if (
      hueMethod != null &&
      hueMethod.type === 'word' &&
      HUE_METHODS.has(hueMethod.value.toLowerCase()) &&
      hue != null &&
      hue.type === 'word' &&
      hue.value.toLowerCase() === 'hue'
    ) {
      const hueId = `types.gradient.${gradientName}.hue_interpolation_method`;
      if (getCompatIdentifier(hueId) != null) {
        features.push({
          endIndex: offset + hue.sourceEndIndex,
          id: hueId,
          index: offset + hueMethod.sourceIndex,
          name: `Hue interpolation method for ${gradientName}`,
          node: parent,
        });
      }
    }
  }

  return features;
}

import type { Feature } from '~/types';

const SYSTEM_COLOR_MAP = new Map<string, string>([
  ['accentcolor', 'types.color.system-color.accentcolor'],
  ['accentcolortext', 'types.color.system-color.accentcolortext'],
  ['mark', 'types.color.system-color.mark'],
  ['marktext', 'types.color.system-color.marktext'],
  ['buttonborder', 'types.color.system-color.buttonborder'],
  ['activetext', 'types.color.system-color'],
  ['buttonface', 'types.color.system-color'],
  ['buttontext', 'types.color.system-color'],
  ['canvas', 'types.color.system-color'],
  ['canvastext', 'types.color.system-color'],
  ['field', 'types.color.system-color'],
  ['fieldtext', 'types.color.system-color'],
  ['graytext', 'types.color.system-color'],
  ['highlight', 'types.color.system-color'],
  ['highlighttext', 'types.color.system-color'],
  ['linktext', 'types.color.system-color'],
  ['selecteditem', 'types.color.system-color'],
  ['selecteditemtext', 'types.color.system-color'],
  ['visitedtext', 'types.color.system-color'],
]);

type Params = {
  node: import('~/value_parser').WordNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const featureId = SYSTEM_COLOR_MAP.get(node.value.toLowerCase());
  if (featureId == null) {
    return [];
  }

  const offset = parent.valueStartIndex;

  return [
    {
      endIndex: offset + node.sourceEndIndex,
      id: featureId,
      index: offset + node.sourceIndex,
      name: `"${node.rawValue}" system color`,
      node: parent,
    },
  ];
}

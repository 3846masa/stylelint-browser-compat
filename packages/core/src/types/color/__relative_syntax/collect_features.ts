import type { Feature } from '~/types';

const COLOR_FUNCTION_MAP = new Map([
  ['color', 'color'],
  ['hsl', 'hsl'],
  ['hsla', 'hsl'],
  ['hwb', 'hwb'],
  ['lab', 'lab'],
  ['lch', 'lch'],
  ['oklab', 'oklab'],
  ['oklch', 'oklch'],
  ['rgb', 'rgb'],
  ['rgba', 'rgb'],
]);

type Params = {
  functionName: string;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ functionName, node, parent }: Params): Feature[] {
  const colorFunction = COLOR_FUNCTION_MAP.get(functionName.toLowerCase());
  if (colorFunction == null) {
    return [];
  }

  const first = node.nodes.find((child) => child.type !== 'space');
  if (first?.type !== 'word' || first.value.toLowerCase() !== 'from') {
    return [];
  }

  const offset = parent.valueStartIndex;
  const index = offset + node.sourceIndex;
  const endIndex = offset + node.sourceEndIndex;

  return [
    {
      endIndex,
      id: `types.color.${colorFunction}.relative_syntax`,
      index,
      name: `Relative color syntax of ${functionName}()`,
      node: parent,
    },
  ];
}

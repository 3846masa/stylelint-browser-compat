import { getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';

type Params = {
  functionName: string;
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

/**
 * Basic-shape contexts: rect()/path() mean different things depending on the
 * property they appear in.
 */
export function collectFeatures({ functionName, node, parent }: Params): Feature[] {
  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  const push = (id: string, name: string): void => {
    if (getCompatIdentifier(id) == null) {
      return;
    }
    features.push({
      endIndex: offset + node.sourceEndIndex,
      id,
      index: offset + node.sourceIndex,
      name,
      node: parent,
    });
  };

  if (functionName === 'rect') {
    if (parent.prop === 'clip') {
      push('types.shape', `rect() shape`);
      push('types.shape.rect', `rect() shape`);
    } else {
      push('types.basic-shape.rect', `rect() function as basic shape`);
    }
  }

  if (functionName === 'path') {
    switch (parent.prop) {
      case 'clip-path': {
        push('types.basic-shape.path.clip-path', `path() function in clip-path`);
        break;
      }
      case 'offset-path': {
        push('types.basic-shape.path.offset-path', `path() function in offset-path`);
        break;
      }
      case 'd': {
        push('types.basic-shape.path.d', `path() function in d`);
        break;
      }
    }
  }

  return features;
}

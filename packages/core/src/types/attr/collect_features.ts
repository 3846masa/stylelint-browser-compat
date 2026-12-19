import { typeUnitNameMap } from './type_unit_name_map';

import { getCompatIdentifier } from '~/bcd';
import { getCaseInsensitive } from '~/map_utils';
import type { Feature } from '~/types';

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'attr') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  const [, firstDiv, second, secondDiv, third] = node.nodes;
  let fallbackReported = false;

  const push = (id: string, name: string, target: import('~/value_parser').Node): void => {
    if (getCompatIdentifier(id) == null) {
      return;
    }
    features.push({
      endIndex: offset + target.sourceEndIndex,
      id,
      index: offset + target.sourceIndex,
      name,
      node: parent,
    });
  };

  if (second != null) {
    if (firstDiv?.type === 'div' && firstDiv.value === ',') {
      fallbackReported = true;
      const index = offset + second.sourceIndex;
      const endIndex = offset + second.sourceEndIndex;

      features.push({
        endIndex,
        id: `types.attr.fallback`,
        index,
        name: `Fallback value for attr()`,
        node: parent,
      });
    }
    if (firstDiv?.type === 'space') {
      const featureId = getCaseInsensitive(typeUnitNameMap, second.value);

      if (featureId != null) {
        const index = offset + second.sourceIndex;
        const endIndex = offset + second.sourceEndIndex;

        features.push({
          endIndex,
          id: featureId,
          index,
          name: `"${second.value}" unit keyword for attr()`,
          node: parent,
        });
      }

      if (second.type === 'word' && second.value.toLowerCase() === 'raw-string') {
        push(`types.attr.raw-string`, `raw-string for attr()`, second);
      }

      if (second.type === 'function' && second.value.toLowerCase() === 'type') {
        push(`types.attr.type_function`, `type() function for attr()`, second);

        const syntax = second.nodes
          .filter((child) => child.type === 'word')
          .map((child) => child.value)
          .join('');

        for (const rawPart of syntax.split('|')) {
          const name = rawPart.trim().replace(/^</, '').replace(/>$/, '');
          if (name === '') {
            continue;
          }
          if (name === 'declaration-value') {
            push(`types.attr.declaration-value`, `<declaration-value> for attr()`, second);
          } else {
            push(`types.attr.type_function.${name}`, `"${name}" syntax for attr()`, second);
          }
        }
      }
    }
  }

  const pipe = node.nodes.find((child) => child.type === 'word' && child.value.includes('|'));
  if (pipe != null && pipe.type === 'word') {
    const pipeOffset = pipe.value.indexOf('|');
    push(`types.attr.attr-name_accepts_namespaces`, `namespaced attribute name for attr()`, {
      ...pipe,
      sourceEndIndex: pipe.sourceIndex + pipeOffset + 1,
      sourceIndex: pipe.sourceIndex + pipeOffset,
    });
  }

  if (third != null && secondDiv?.type === 'div' && secondDiv.value === ',' && !fallbackReported) {
    const index = offset + third.sourceIndex;
    const endIndex = offset + third.sourceEndIndex;

    features.push({
      endIndex,
      id: `types.attr.fallback`,
      index,
      name: `Fallback value for attr()`,
      node: parent,
    });
  }

  return features;
}

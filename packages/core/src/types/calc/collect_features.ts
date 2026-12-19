import { getCompatData, getCompatIdentifier } from '~/bcd';
import type { Feature } from '~/types';
import { unit as parseUnit } from '~/value_parser';

type Params = {
  node: import('~/value_parser').FunctionNode;
  parent: import('~/document').Declaration;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const funcName = node.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
  if (funcName !== 'calc') {
    return [];
  }

  const features: Feature[] = [];
  const offset = parent.valueStartIndex;

  let areAllValuesNumber = true;
  let hasValue = false;

  for (const child of node.nodes) {
    if (child.type === 'function') {
      // A function argument is not known to be a number.
      areAllValuesNumber = false;
      const funcName = child.value.replace(/^-(?:ms|o|webkit|moz)-/, '');
      if (funcName === 'calc') {
        const index = offset + child.sourceIndex;
        const endIndex = offset + child.sourceEndIndex;

        features.push({
          endIndex,
          id: `types.calc.nested`,
          index,
          name: `Nested calc()`,
          node: parent,
        });
      }
    }
    if (child.type === 'word') {
      hasValue = true;
      const { unit: unitName } = parseUnit(child.value) || { number: null, unit: null };
      if (unitName != null && unitName !== '') {
        areAllValuesNumber = false;
      }

      const lower = child.value.toLowerCase();
      const keyword = Object.keys(getCompatData('types.calc-keyword')).find(
        (key) => key !== '__compat' && key.toLowerCase() === lower,
      );
      if (keyword != null) {
        const index = offset + child.sourceIndex;
        const endIndex = offset + child.sourceEndIndex;

        if (getCompatIdentifier('types.calc-keyword') != null) {
          features.push({
            endIndex,
            id: `types.calc-keyword`,
            index,
            name: `calc keyword`,
            node: parent,
          });
        }
        if (getCompatIdentifier(`types.calc-keyword.${keyword}`) != null) {
          features.push({
            endIndex,
            id: `types.calc-keyword.${keyword}`,
            index,
            name: `"${child.rawValue}" keyword in calc()`,
            node: parent,
          });
        }
      }
    }
  }

  if (areAllValuesNumber && hasValue) {
    const index = offset + node.sourceIndex;
    const endIndex = offset + node.sourceEndIndex;

    features.push({
      endIndex,
      id: `types.calc.number_values`,
      index,
      name: `<number> value with calc()`,
      node: parent,
    });
  }

  return features;
}

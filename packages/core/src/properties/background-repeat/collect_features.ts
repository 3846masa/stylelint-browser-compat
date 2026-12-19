import {
  collectFeatures as collectPropertiesBackgroundRepeatRoundFeatures,
  collectFeatures as collectPropertiesBackgroundRepeatRoundFeatures2,
} from '~/properties/background-repeat/round/collect_features';
import {
  collectFeatures as collectPropertiesBackgroundRepeatSpaceFeatures,
  collectFeatures as collectPropertiesBackgroundRepeatSpaceFeatures2,
} from '~/properties/background-repeat/space/collect_features';
import type { Feature } from '~/types';

const REPEAT_SINGLE_KEYWORD_LIST = ['repeat-x', 'repeat-y'];
const REPEAT_GENERAL_KEYWORD_LIST = ['repeat', 'space', 'round', 'no-repeat'];
const REPEAT_KEYWORD_LIST = [...REPEAT_SINGLE_KEYWORD_LIST, ...REPEAT_GENERAL_KEYWORD_LIST];

type Params = {
  nodes: import('~/value_parser').Node[];
  parent: import('~/document').Declaration;
};

export function collectFeatures({ nodes, parent }: Params): Feature[] {
  const prop = parent.prop.replace(/^-(webkit|moz|ms|o)-/, '');
  if (prop !== 'background' && prop !== 'background-repeat') {
    return [];
  }

  const featureGroups: Feature[][] = [];
  const features: Feature[] = [];

  const bgRepeatList: import('~/value_parser').Node[][] = [[]];

  for (const node of nodes) {
    if (node.type === 'div' && node.value === ',') {
      bgRepeatList.push([]);
    } else {
      const bgRepeat = bgRepeatList.at(-1);
      bgRepeat?.push(node);
    }
  }

  const offset = parent.valueStartIndex;

  if (bgRepeatList.length >= 2) {
    const index = offset;
    const endIndex = (parent.valueNode.loc?.end.offset ?? 0) - parent.startOffset;

    features.push({
      endIndex,
      id: `properties.background-repeat.multiple_backgrounds`,
      index,
      name: `Multiple backgrounds`,
      node: parent,
    });
  }

  for (const bgRepeat of bgRepeatList) {
    for (let idx = 0; idx < bgRepeat.length; idx++) {
      const first = bgRepeat[idx];
      const second = bgRepeat[idx + 2];

      if (first?.type !== 'word' || !REPEAT_KEYWORD_LIST.includes(first.value)) {
        continue;
      }

      if (!REPEAT_GENERAL_KEYWORD_LIST.includes(first.value)) {
        break;
      }

      if (second?.type === 'word' && REPEAT_GENERAL_KEYWORD_LIST.includes(second.value)) {
        const index = offset + first.sourceIndex;
        const endIndex = offset + second.sourceEndIndex;

        features.push({
          endIndex,
          id: `properties.background-repeat.2-value`,
          index,
          name: `Different values for x & y directions specified as background-repeat`,
          node: parent,
        });

        featureGroups.push(collectPropertiesBackgroundRepeatRoundFeatures({ nodes: [first, second], parent }));
        featureGroups.push(collectPropertiesBackgroundRepeatSpaceFeatures({ nodes: [first, second], parent }));
        break;
      } else {
        featureGroups.push(collectPropertiesBackgroundRepeatRoundFeatures2({ nodes: [first], parent }));
        featureGroups.push(collectPropertiesBackgroundRepeatSpaceFeatures2({ nodes: [first], parent }));
        break;
      }
    }
  }

  return [...features, ...featureGroups.flat()];
}

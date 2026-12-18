import { getCompatIdentifier } from '~/bcd';
import { isPseudoElement } from '~/selector_parser';
import { pseudoSelectorNameSet } from '~/selectors/__pseudos/pseudo_selector_name_set';
import { collectFeatures as collectSelectorsActiveNonAElementsFeatures } from '~/selectors/active/non_a_elements/collect_features';
import { collectFeatures as collectSelectorsAfterAnimationAndTransitionSupportFeatures } from '~/selectors/after/animation_and_transition_support/collect_features';
import { collectFeatures as collectSelectorsBackdropDialogFeatures } from '~/selectors/backdrop/dialog/collect_features';
import { collectFeatures as collectSelectorsBeforeAnimationAndTransitionSupportFeatures } from '~/selectors/before/animation_and_transition_support/collect_features';
import { collectFeatures as collectSelectorsCueSelectorArgumentFeatures } from '~/selectors/cue/selector_argument/collect_features';
import { collectFeatures as collectSelectorsHostfunctionFeatures } from '~/selectors/hostfunction/collect_features';
import { collectFeatures as collectSelectorsHoverFeatures } from '~/selectors/hover/collect_features';
import { collectFeatures as collectSelectorsInvalidFeatures } from '~/selectors/invalid/collect_features';
import { collectFeatures as collectSelectorsMarkerAnimationAndTransitionSupportFeatures } from '~/selectors/marker/animation_and_transition_support/collect_features';
import { collectFeatures as collectSelectorsNotSelectorListFeatures } from '~/selectors/not/selector_list/collect_features';
import { collectFeatures as collectSelectorsNthChildOfSyntaxFeatures } from '~/selectors/nth-child/of_syntax/collect_features';
import { collectFeatures as collectSelectorsNthLastChildOfSyntaxFeatures } from '~/selectors/nth-last-child/of_syntax/collect_features';
import { collectFeatures as collectSelectorsValidFeatures } from '~/selectors/valid/collect_features';
import type { Feature } from '~/types';

const PSEUDO_TYPE_CLASS = 'pseudo-class';
const PSEUDO_TYPE_ELEMENT = 'pseudo-element';

type Params = {
  node: import('~/selector_parser').Pseudo;
  parent: import('~/document').Rule;
};

export function collectFeatures({ node, parent }: Params): Feature[] {
  const featureGroups: Feature[][] = [];

  const pseudoType = isPseudoElement(node) ? PSEUDO_TYPE_ELEMENT : PSEUDO_TYPE_CLASS;

  const index = node.sourceIndex;
  const endIndex = node.sourceEndIndex;

  const [, vendorPrefix] = /^::?(-(?:webkit|moz|ms|o)-)/.exec(node.value) ?? [];

  const selector = node.value;
  const id = selector.replace(/^::?/, '');

  if (pseudoSelectorNameSet.has(id)) {
    featureGroups.push([
      {
        endIndex,
        id: `selectors.${id}`,
        index,
        name: `"${selector}" ${pseudoType}`,
        node: parent,
        ...(vendorPrefix == null ? {} : { prefix: vendorPrefix }),
      },
    ]);
  } else if (vendorPrefix != null) {
    const selector = node.value.replace(vendorPrefix, '');
    const id = selector.replace(/^::?/, '');

    if (pseudoSelectorNameSet.has(id)) {
      featureGroups.push([
        {
          endIndex,
          id: `selectors.${id}`,
          index,
          name: `"${selector}" ${pseudoType}`,
          node: parent,
          prefix: vendorPrefix,
        },
      ]);
    }
  }

  switch (id) {
    case 'scroll-button': {
      const inner = /\(([^)]*)\)/.exec(node.toString())?.[1]?.trim().toLowerCase();
      const key = inner === '*' ? 'star' : inner;
      if (key != null && key !== '') {
        const featureId = `selectors.scroll-button.${key}`;
        if (getCompatIdentifier(featureId) != null) {
          featureGroups.push([
            {
              endIndex,
              id: featureId,
              index,
              name: `"::scroll-button(${inner ?? ''})" pseudo-element`,
              node: parent,
            },
          ]);
        }
      }
      break;
    }
    case 'active': {
      featureGroups.push(collectSelectorsActiveNonAElementsFeatures({ node, parent }));
      break;
    }
    case 'after': {
      featureGroups.push(collectSelectorsAfterAnimationAndTransitionSupportFeatures({ node, parent }));
      break;
    }
    case 'backdrop': {
      featureGroups.push(collectSelectorsBackdropDialogFeatures({ node, parent }));
      break;
    }
    case 'before': {
      featureGroups.push(collectSelectorsBeforeAnimationAndTransitionSupportFeatures({ node, parent }));
      break;
    }
    case 'cue': {
      featureGroups.push(collectSelectorsCueSelectorArgumentFeatures({ node, parent }));
      break;
    }
    case 'host': {
      featureGroups.push(collectSelectorsHostfunctionFeatures({ node, parent }));
      break;
    }
    case 'hover': {
      featureGroups.push(collectSelectorsHoverFeatures({ node, parent }));
      break;
    }
    case 'invalid': {
      featureGroups.push(collectSelectorsInvalidFeatures({ node, parent }));
      break;
    }
    case 'marker': {
      featureGroups.push(collectSelectorsMarkerAnimationAndTransitionSupportFeatures({ node, parent }));
      break;
    }
    case 'not': {
      featureGroups.push(collectSelectorsNotSelectorListFeatures({ node, parent }));
      break;
    }
    case 'nth-child': {
      featureGroups.push(collectSelectorsNthChildOfSyntaxFeatures({ node, parent }));
      break;
    }
    case 'nth-last-child': {
      featureGroups.push(collectSelectorsNthLastChildOfSyntaxFeatures({ node, parent }));
      break;
    }
    case 'valid': {
      featureGroups.push(collectSelectorsValidFeatures({ node, parent }));
      break;
    }
  }

  const features = featureGroups.flat();
  return features;
}

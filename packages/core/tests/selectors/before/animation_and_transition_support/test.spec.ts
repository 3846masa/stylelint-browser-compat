/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 11' }],
  reject: [
    {
      code: stripIndent`
        a::before {
          transition: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'selectors.before.animation_and_transition_support',
        'CSS transition for "::before" pseudo-element',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before',
      ),
    },
    {
      code: stripIndent`
        a::before {
          transition: none;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.transition.none',
        '"none" value specified as transition',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition',
      ),
    },
    {
      code: stripIndent`
        a::before {
          animation: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'selectors.before.animation_and_transition_support',
        'CSS animation for "::before" pseudo-element',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::before',
      ),
    },
    {
      code: stripIndent`
        a::before {
          animation: none;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.animation.none',
        '"none" value specified as animation',
        'IE 11',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/animation',
      ),
    },
  ],
});

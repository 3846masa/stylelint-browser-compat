/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 79',
    },
  ],
  reject: [
    {
      code: stripIndent`
        a::marker {
          transition: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'selectors.marker.animation_and_transition_support',
        'CSS transition for "::marker" pseudo-element',
        'Firefox 79',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker',
      ),
    },
    {
      code: stripIndent`
        a::marker {
          animation: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 12,
      message: messages.rejected(
        'selectors.marker.animation_and_transition_support',
        'CSS animation for "::marker" pseudo-element',
        'Firefox 79',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/::marker',
      ),
    },
  ],
});

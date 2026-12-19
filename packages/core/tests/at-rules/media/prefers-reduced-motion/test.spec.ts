/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 73',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media (prefers-reduced-motion) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 31,
      message: messages.rejected(
        'at-rules.media.prefers-reduced-motion',
        '"prefers-reduced-motion" media feature',
        'Chrome 73',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion',
      ),
    },
  ],
});

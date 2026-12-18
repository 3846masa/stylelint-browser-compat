/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        @media (horizontal-viewport-segments: 2) {
        }
      `,
      line: 1,
      column: 9,
      endLine: 1,
      endColumn: 37,
      message: messages.rejected(
        'at-rules.media.horizontal-viewport-segments',
        '"horizontal-viewport-segments" media feature',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/horizontal-viewport-segments',
      ),
    },
  ],
});
